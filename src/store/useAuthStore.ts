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
import { collection, deleteDoc, doc, getDocs, increment, onSnapshot, runTransaction, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore'
import { auth, firestore } from '../lib/firebase'
import { isEnshEmail, isValidMatricule, normalizeEmail } from '../utils/identity'
import { calculateLevelXp } from '../config/xp'
import { useAppStore } from './useAppStore'

export interface StudentProfile {
  name: string
  group: string
  matricule: string
  email: string
  language: 'fr' | 'ar' | 'en'
  theme: 'dark' | 'light'
  createdAt?: unknown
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
  submitFocusSession: (earnedXp: number, moduleId?: 'physique_03' | 'physique_04') => Promise<number>
}

function userProfileFields(user: User, profile: StudentProfile | null) {
  return {
    name: profile?.name?.trim() || user.displayName?.trim() || user.email?.split('@')[0] || 'Student',
    group: profile?.group ?? '',
    matricule: profile?.matricule ?? '',
    email: profile?.email ?? user.email ?? '',
    language: profile?.language ?? 'en',
    theme: profile?.theme ?? 'dark'
  }
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  profile: null,
  isAdmin: false,
  loading: true,
  start: () => {
    let unsubscribeUser: (() => void) | undefined
    let active = true
    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      unsubscribeUser?.()
      unsubscribeUser = undefined
      useAppStore.getState().setPoints(0)
      set({ user, loading: false, profile: null, isAdmin: false })
      if (!user || !active) return

      try {
        await user.reload()
        if (!active || auth.currentUser?.uid !== user.uid) return
        set({ user: auth.currentUser })
        const token = await user.getIdTokenResult()
        if (!active || auth.currentUser?.uid !== user.uid) return
        set({ isAdmin: token.claims.admin === true })
        unsubscribeUser = onSnapshot(doc(firestore, 'users', user.uid), { includeMetadataChanges: true }, (snapshot) => {
          if (!active || auth.currentUser?.uid !== user.uid || snapshot.metadata.fromCache) return
          const data = snapshot.data()
          useAppStore.getState().setPoints(Number(data?.xp ?? 0))
          set({ profile: snapshot.exists() ? data as StudentProfile : null })
          const starsByLevel = data?.starsByLevel
          if (starsByLevel && typeof starsByLevel === 'object') {
            useAppStore.getState().hydrateLevelStars(starsByLevel as Record<string, number>)
          }
        }, (error) => {
          console.error('Failed to subscribe to the signed-in user profile:', error)
          if (active && auth.currentUser?.uid === user.uid) useAppStore.getState().setPoints(0)
        })
      } catch (error) {
        console.error('Failed to initialize the signed-in user profile:', error)
      }
    })
    return () => {
      active = false
      unsubscribeAuth()
      unsubscribeUser?.()
    }
  },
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
    const user = auth.currentUser
    const profile = get().profile
    if (!user) throw new Error('NOT_SIGNED_IN')
    const uid = user.uid
    let gained = 0
    await runTransaction(firestore, async (transaction) => {
      const progressRef = doc(firestore, 'progress', uid, 'levels', levelId)
      const userRef = doc(firestore, 'users', uid)
      const progressSnapshot = await transaction.get(progressRef)
      const userSnapshot = await transaction.get(userRef)
      const previous = progressSnapshot.exists() ? progressSnapshot.data() : null
      const userData = userSnapshot.exists() ? userSnapshot.data() : null
      const currentStarsByLevel = (userData?.starsByLevel as Record<string, number> | undefined) ?? {}
      const previousStars = Math.max(Number(previous?.stars ?? 0), Number(currentStarsByLevel[levelId] ?? 0))
      const safeStars = Math.max(previousStars, Math.min(3, Math.max(0, Math.round(stars))))
      const safeScore = Math.min(100, Math.max(0, Math.round(bestScore)))
      const safeTime = Math.max(0, Math.round(bestTimeSec))
      const firstCompletion = previousStars === 0
      gained = calculateLevelXp(previousStars, safeStars, firstCompletion)
      transaction.set(userRef, {
        ...userProfileFields(user, profile),
        xp: increment(gained),
        xpByModule: { [moduleId]: increment(gained) },
        stars: increment(Math.max(0, safeStars - previousStars)),
        starsByLevel: { ...currentStarsByLevel, [levelId]: safeStars },
      }, { merge: true })
      transaction.set(progressRef, {
        moduleId,
        stars: safeStars,
        bestScore: Math.max(safeScore, Number(previous?.bestScore ?? 0)),
        bestTimeSec: previous ? Math.min(safeTime, Number(previous.bestTimeSec ?? safeTime)) : safeTime,
        attempts: Number(previous?.attempts ?? 0) + 1,
        completedAt: serverTimestamp()
      })
    })
    return gained
  },
  submitFocusSession: async (earnedXp, moduleId = 'physique_03') => {
    const user = auth.currentUser
    if (!user) throw new Error('NOT_SIGNED_IN')
    const safeEarnedXp = Math.max(0, Math.floor(earnedXp))
    if (safeEarnedXp === 0) return 0
    await setDoc(doc(firestore, 'users', user.uid), {
      ...userProfileFields(user, get().profile),
      xp: increment(safeEarnedXp),
      xpByModule: { [moduleId]: increment(safeEarnedXp) }
    }, { merge: true })
    return safeEarnedXp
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
    if (profile?.matricule) await deleteDoc(doc(firestore, 'matricules', profile.matricule))
    await deleteUser(user)
  }
}))
