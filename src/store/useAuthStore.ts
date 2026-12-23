import { create } from 'zustand'
import {
  createUserWithEmailAndPassword,
  deleteUser,
  onAuthStateChanged,
  reauthenticateWithCredential,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
  EmailAuthProvider,
  type User
} from 'firebase/auth'
import { collection, deleteDoc, doc, getDoc, getDocs, increment, runTransaction, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore'
import { auth, firestore } from '../lib/firebase'
import { isEnshEmail, isValidMatricule, normalizeEmail } from '../utils/identity'
import { calculateLevelXp } from '../config/xp'

export interface StudentProfile {
  name: string
  group: string
  matricule: string
  email: string
  language: 'fr' | 'ar' | 'en'
  theme: 'dark' | 'light'
  createdAt?: unknown
}

export interface MistakeItem {
  id: string
  moduleId: 'physique_03' | 'physique_04'
  chapterId: string
  levelId: string
  questionId: string
  wrongCount: number
  lastWrongAt: unknown
  lastAnswer: unknown
}

interface AuthState {
  user: User | null
  profile: StudentProfile | null
  isAdmin: boolean
  loading: boolean
  start: () => () => void
  register: (input: { name: string; matricule: string; email: string; group: string; password: string; language: 'fr' | 'ar' | 'en'; theme: 'dark' | 'light' }) => Promise<void>
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
  resendVerification: () => Promise<void>
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>
  updateProfile: (patch: Partial<Pick<StudentProfile, 'name' | 'group' | 'language' | 'theme'>>) => Promise<void>
  deleteAccount: (password: string) => Promise<void>
  submitLevel: (levelId: string, stars: number, bestScore: number, bestTimeSec: number, moduleId?: 'physique_03' | 'physique_04') => Promise<number>
  submitResource: (resourceId: string, readSeconds: number, scrollDepth: number, markStudied: boolean, moduleId?: 'physique_03' | 'physique_04') => Promise<number>
  logMistake: (input: { chapterId: string; levelId: string; questionId: string; lastAnswer: unknown; moduleId?: 'physique_03' | 'physique_04' }) => Promise<void>
  graduateMistake: (questionId: string) => Promise<void>
  mistakes: MistakeItem[]
  loadMistakes: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  profile: null,
  isAdmin: false,
  loading: true,
  mistakes: [],
  start: () => onAuthStateChanged(auth, async (user) => {
    set({ user, loading: false })
    if (!user) {
      set({ profile: null, isAdmin: false })
      return
    }
    await user.reload()
    set({ user: auth.currentUser })
    const token = await user.getIdTokenResult()
    set({ isAdmin: token.claims.admin === true })
    const snapshot = await getDoc(doc(firestore, 'users', user.uid))
    set({ profile: snapshot.exists() ? snapshot.data() as StudentProfile : null })
    if (snapshot.exists()) {
      const profile = snapshot.data() as StudentProfile
      const publicRef = doc(firestore, 'publicProfiles', user.uid)
      const publicSnapshot = await getDoc(publicRef)
      if (!publicSnapshot.exists()) {
        await setDoc(publicRef, {
          displayName: profile.name,
          group: profile.group,
          xp: 0,
          totalStars: 0,
          accuracy: 0,
          levelBadge: 'Bronze',
          moduleId: 'physique_03',
          xpByModule: { physique_03: 0, physique_04: 0 }
        }).catch(() => undefined)
      } else {
        await setDoc(publicRef, {
          displayName: profile.name,
          group: profile.group
        }, { merge: true }).catch(() => undefined)
      }
      void get().loadMistakes()
      const queueKey = 'physique-2cps:mistake-queue'
      const queue = JSON.parse(localStorage.getItem(queueKey) ?? '[]') as Array<{ chapterId: string; levelId: string; questionId: string; lastAnswer: unknown; moduleId?: 'physique_03' | 'physique_04' }>
      if (queue.length) {
        try {
          for (const item of queue) await get().logMistake(item)
          localStorage.removeItem(queueKey)
        } catch {
          return
        }
      }
    }
  }),
  register: async ({ name, matricule = '', email, group, password, language, theme }) => {
    const normalizedEmail = normalizeEmail(email)
    if (!isEnshEmail(normalizedEmail)) throw new Error('INVALID_ENSH_EMAIL')
    if (matricule && !isValidMatricule(matricule)) throw new Error('INVALID_MATRICULE')
    if (password.length < 8) throw new Error('WEAK_PASSWORD')

    let credential
    try {
      credential = await createUserWithEmailAndPassword(auth, normalizedEmail, password)
    } catch (error: unknown) {
      const code = (error as { code?: string }).code
      if (code === 'auth/email-already-in-use') throw new Error('EMAIL_ALREADY_USED')
      if (code === 'auth/too-many-requests') throw new Error('TOO_MANY_ATTEMPTS')
      throw new Error('NETWORK_ERROR')
    }

    const user = credential.user
    const profile: StudentProfile = {
      name: name.trim(),
      group,
      matricule,
      email: normalizedEmail,
      language,
      theme,
      createdAt: serverTimestamp()
    }
    try {
      await runTransaction(firestore, async (transaction) => {
        if (matricule) {
          const matriculeRef = doc(firestore, 'matricules', matricule)
          const lock = await transaction.get(matriculeRef)
          if (lock.exists()) throw new Error('MATRICULE_ALREADY_USED')
          transaction.set(matriculeRef, { uid: user.uid })
        }
        transaction.set(doc(firestore, 'users', user.uid), { ...profile, xp: 0, stars: 0, lessonsCompleted: 0 })
      })
      await sendEmailVerification(user)
      set({ loading: false })
    } catch (error) {
      console.error('Firestore registration failed:', error)
      await deleteUser(user).catch(() => undefined)
      if ((error as Error).message === 'MATRICULE_ALREADY_USED') throw error
      throw new Error('PROFILE_CREATE_FAILED')
    }
  },
  login: async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, normalizeEmail(email), password)
    } catch (error: unknown) {
      const code = (error as { code?: string }).code
      if (code === 'auth/invalid-credential' || code === 'auth/wrong-password') throw new Error('INVALID_CREDENTIALS')
      if (code === 'auth/too-many-requests') throw new Error('TOO_MANY_ATTEMPTS')
      throw new Error('NETWORK_ERROR')
    }
  },
  logout: () => signOut(auth),
  resetPassword: async (email) => {
    try {
      await sendPasswordResetEmail(auth, normalizeEmail(email))
    } catch (error: unknown) {
      const code = (error as { code?: string }).code
      if (code === 'auth/too-many-requests') throw new Error('TOO_MANY_ATTEMPTS')
      throw new Error('NETWORK_ERROR')
    }
  },
  resendVerification: async () => {
    const user = get().user
    if (!user) throw new Error('NOT_SIGNED_IN')
    await sendEmailVerification(user)
  },
  changePassword: async (currentPassword, newPassword) => {
    const user = get().user
    if (!user?.email) throw new Error('NOT_SIGNED_IN')
    const credential = EmailAuthProvider.credential(user.email, currentPassword)
    await reauthenticateWithCredential(user, credential)
    await updatePassword(user, newPassword)
  },
  updateProfile: async (patch) => {
    const user = get().user
    if (!user) throw new Error('NOT_SIGNED_IN')
    await updateDoc(doc(firestore, 'users', user.uid), patch)
    set({ profile: get().profile ? { ...get().profile!, ...patch } : null })
  },
  submitLevel: async (levelId, stars, bestScore, bestTimeSec, moduleId = 'physique_03') => {
    const user = get().user
    const profile = get().profile
    if (!user || !profile) throw new Error('VERIFICATION_REQUIRED')
    const uid = user.uid
    let gained = 0
    await runTransaction(firestore, async (transaction) => {
      const progressRef = doc(firestore, 'progress', uid, 'levels', levelId)
      const publicRef = doc(firestore, 'publicProfiles', uid)
      const userRef = doc(firestore, 'users', uid)
      const progressSnapshot = await transaction.get(progressRef)
      const publicSnapshot = await transaction.get(publicRef)
      const userSnapshot = await transaction.get(userRef)
      const previous = progressSnapshot.exists() ? progressSnapshot.data() : null
      const previousStars = Number(previous?.stars ?? 0)
      const safeStars = Math.min(3, Math.max(0, Math.round(stars)))
      const safeScore = Math.min(100, Math.max(0, Math.round(bestScore)))
      const safeTime = Math.max(0, Math.round(bestTimeSec))
      const firstCompletion = !progressSnapshot.exists()
      gained = calculateLevelXp(previousStars, safeStars, firstCompletion)
      const publicData = publicSnapshot.exists() ? publicSnapshot.data() : null
      const userData = userSnapshot.exists() ? userSnapshot.data() : null
      const currentXp = Number(publicData?.xp ?? userData?.xp ?? 0)
      const currentStars = Number(publicData?.totalStars ?? userData?.stars ?? 0)
      const currentAccuracy = Number(publicData?.accuracy ?? 0)
      const xp = currentXp + gained
      const totalStars = currentStars + Math.max(0, safeStars - previousStars)
      const accuracy = firstCompletion ? safeScore : Math.round((currentAccuracy + safeScore) / 2)
      transaction.update(userRef, {
        xp: increment(gained),
        stars: increment(Math.max(0, safeStars - previousStars)),
        lessonsCompleted: increment(1),
        name: profile.name,
        group: profile.group
      })
      transaction.set(progressRef, {
        moduleId,
        stars: safeStars,
        bestScore: Math.max(safeScore, Number(previous?.bestScore ?? 0)),
        bestTimeSec: previous ? Math.min(safeTime, Number(previous.bestTimeSec ?? safeTime)) : safeTime,
        attempts: Number(previous?.attempts ?? 0) + 1,
        completedAt: serverTimestamp()
      })
      transaction.set(publicRef, {
        displayName: profile.name,
        group: profile.group,
        xp,
        totalStars,
        accuracy,
        levelBadge: xp >= 500 ? 'Gold' : xp >= 150 ? 'Silver' : 'Bronze',
        moduleId,
        xpByModule: {
          ...(publicData?.xpByModule as Record<string, number> | undefined),
          [moduleId]: Number((publicData?.xpByModule as Record<string, number> | undefined)?.[moduleId] ?? 0) + gained
        }
      }, { merge: true })
    })
    return gained
  },
  submitResource: async (resourceId, readSeconds, scrollDepth, markStudied, moduleId = 'physique_03') => {
    const user = get().user
    const profile = get().profile
    if (!user || !profile) throw new Error('VERIFICATION_REQUIRED')
    const uid = user.uid
    const qualifies = markStudied || (readSeconds >= 20 && scrollDepth >= 0.6)
    if (!qualifies) return 0
    let gained = 0
    await runTransaction(firestore, async (transaction) => {
      const readingRef = doc(firestore, 'reading', uid, 'resources', resourceId)
      const publicRef = doc(firestore, 'publicProfiles', uid)
      const readingSnapshot = await transaction.get(readingRef)
      if (readingSnapshot.exists()) return
      const publicSnapshot = await transaction.get(publicRef)
      const publicData = publicSnapshot.exists() ? publicSnapshot.data() : null
      gained = 15
      transaction.set(readingRef, {
        moduleId,
        opened: true,
        readSeconds: Math.max(0, Math.round(readSeconds)),
        completedAt: serverTimestamp()
      })
      transaction.update(doc(firestore, 'users', uid), {
        xp: increment(gained)
      })
      transaction.set(publicRef, {
        displayName: profile.name,
        group: profile.group,
        xp: Number(publicData?.xp ?? 0) + gained,
        totalStars: Number(publicData?.totalStars ?? 0),
        accuracy: Number(publicData?.accuracy ?? 0),
        levelBadge: 'Bronze',
        moduleId,
        xpByModule: {
          ...(publicData?.xpByModule as Record<string, number> | undefined),
          [moduleId]: Number((publicData?.xpByModule as Record<string, number> | undefined)?.[moduleId] ?? 0) + gained
        }
      }, { merge: true })
    })
    return gained
  },
  loadMistakes: async () => {
    const user = get().user
    if (!user) {
      set({ mistakes: [] })
      return
    }
    const snapshot = await getDocs(collection(firestore, 'mistakes', user.uid, 'items'))
    const mistakes = snapshot.docs.map((item) => ({
      id: item.id,
      ...(item.data() as Omit<MistakeItem, 'id'>)
    }))
    set({ mistakes })
  },
  logMistake: async ({ chapterId, levelId, questionId, lastAnswer, moduleId = 'physique_03' }) => {
    const user = get().user
    if (!user) {
      const key = 'physique-2cps:mistake-queue'
      const queued = JSON.parse(localStorage.getItem(key) ?? '[]') as unknown[]
      queued.push({ chapterId, levelId, questionId, lastAnswer, moduleId, queuedAt: Date.now() })
      localStorage.setItem(key, JSON.stringify(queued))
      return
    }
    const ref = doc(firestore, 'mistakes', user.uid, 'items', questionId)
    await runTransaction(firestore, async (transaction) => {
      const existing = await transaction.get(ref)
      const wrongCount = existing.exists() ? Number(existing.data().wrongCount ?? 0) + 1 : 1
      transaction.set(ref, {
        moduleId,
        chapterId,
        levelId,
        questionId,
        wrongCount,
        lastWrongAt: serverTimestamp(),
        lastAnswer
      })
    })
  },
  graduateMistake: async (questionId) => {
    const user = get().user
    if (!user) return
    await deleteDoc(doc(firestore, 'mistakes', user.uid, 'items', questionId))
  },
  deleteAccount: async (password) => {
    const user = get().user
    if (!user?.email) throw new Error('NOT_SIGNED_IN')
    const profile = get().profile
    const credential = EmailAuthProvider.credential(user.email, password)
    await reauthenticateWithCredential(user, credential)
    await deleteDoc(doc(firestore, 'users', user.uid))
    await deleteDoc(doc(firestore, 'publicProfiles', user.uid))
    const progressDocs = await getDocs(collection(firestore, 'progress', user.uid, 'levels'))
    await Promise.all(progressDocs.docs.map((snapshot) => deleteDoc(snapshot.ref)))
    const readingDocs = await getDocs(collection(firestore, 'reading', user.uid, 'resources'))
    await Promise.all(readingDocs.docs.map((snapshot) => deleteDoc(snapshot.ref)))
    const mistakeDocs = await getDocs(collection(firestore, 'mistakes', user.uid, 'items'))
    await Promise.all(mistakeDocs.docs.map((snapshot) => deleteDoc(snapshot.ref)))
    if (profile?.matricule) await deleteDoc(doc(firestore, 'matricules', profile.matricule))
    await deleteUser(user)
  }
}))
