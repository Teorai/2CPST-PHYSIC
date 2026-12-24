import { afterAll, beforeAll, describe, it } from 'vitest'
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment
} from '@firebase/rules-unit-testing'
import { doc, getDoc, increment, setDoc, updateDoc } from 'firebase/firestore'

let env: RulesTestEnvironment
const rulesDescribe = process.env.FIRESTORE_EMULATOR_HOST ? describe : describe.skip

beforeAll(async () => {
  if (!process.env.FIRESTORE_EMULATOR_HOST) return
  env = await initializeTestEnvironment({
    projectId: 'physic-2cpst',
    firestore: {
      host: '127.0.0.1',
      port: 8080,
      rules: (await import('node:fs')).readFileSync('firestore.rules', 'utf8')
    }
  })
})

afterAll(async () => {
  await env?.cleanup()
})

rulesDescribe('Firestore security rules', () => {
  it('blocks another student private profile', async () => {
    const alice = env.authenticatedContext('alice', {
      email: 'test.user@ensh.dz',
      email_verified: true
    })
    await assertFails(setDoc(doc(alice.firestore(), 'users', 'bob'), {
      name: 'Fake', group: 'Groupe 01', matricule: '00000001', email: 'test.user@ensh.dz'
    }))
  })

  it('allows a verified ENSH profile and blocks XP on an unverified public profile', async () => {
    const verified = env.authenticatedContext('alice', {
      email: 'test.user@ensh.dz',
      email_verified: true
    })
    await assertSucceeds(setDoc(doc(verified.firestore(), 'users', 'alice'), {
      name: 'Test User', group: 'Groupe 01', matricule: '00000001',
      email: 'test.user@ensh.dz', language: 'fr', theme: 'dark'
    }))
    await assertSucceeds(setDoc(doc(verified.firestore(), 'publicProfiles', 'alice'), {
      displayName: 'Test User', group: 'Groupe 01', xp: 25,
      totalStars: 1, accuracy: 100, levelBadge: 'Bronze',
      moduleId: 'physique_03', xpByModule: { physique_03: 25, physique_04: 0 }
    }))

    const unverified = env.authenticatedContext('bob', {
      email: 'test.user@ensh.dz',
      email_verified: false
    })
    await assertFails(setDoc(doc(unverified.firestore(), 'publicProfiles', 'bob'), {
      displayName: 'Test', group: 'Groupe 01', xp: 25,
      totalStars: 1, accuracy: 100, levelBadge: 'Bronze',
      moduleId: 'physique_03', xpByModule: { physique_03: 25, physique_04: 0 }
    }))
  })

  it('allows an unverified ENSH account without a matricule to persist XP', async () => {
    const student = env.authenticatedContext('student', {
      email: 'student.user@ensh.dz',
      email_verified: false
    })
    const userRef = doc(student.firestore(), 'users', 'student')
    await assertSucceeds(setDoc(userRef, {
      name: 'Student', group: 'Groupe 01', matricule: '', xp: 0,
      stars: 0, lessonsCompleted: 0, email: 'student.user@ensh.dz'
    }))
    await assertSucceeds(updateDoc(userRef, { xp: increment(20) }))
  })

  it('does not allow a duplicated matricule lock', async () => {
    const alice = env.authenticatedContext('alice', {
      email: 'test.user@ensh.dz',
      email_verified: true
    })
    await assertSucceeds(setDoc(doc(alice.firestore(), 'matricules', '00000001'), { uid: 'alice' }))
    await assertFails(setDoc(doc(alice.firestore(), 'matricules', '00000001'), { uid: 'alice' }))
  })

  it('blocks look-alike domains and XP inflation', async () => {
    const lookalike = env.authenticatedContext('evil', {
      email: 'test.user@ensh.dz.evil.com',
      email_verified: true
    })
    await assertFails(setDoc(doc(lookalike.firestore(), 'publicProfiles', 'evil'), {
      displayName: 'Test', group: 'Groupe 01', xp: 25,
      totalStars: 1, accuracy: 100, levelBadge: 'Bronze',
      moduleId: 'physique_03', xpByModule: { physique_03: 25, physique_04: 0 }
    }))

    const verified = env.authenticatedContext('alice', {
      email: 'test.user@ensh.dz',
      email_verified: true
    })
    await assertFails(setDoc(doc(verified.firestore(), 'publicProfiles', 'alice'), {
      displayName: 'Test', group: 'Groupe 01', xp: 999999,
      totalStars: 1, accuracy: 100, levelBadge: 'Bronze',
      moduleId: 'physique_03', xpByModule: { physique_03: 999999, physique_04: 0 }
    }))
  })

  it('keeps matricule locks non-listable', async () => {
    const alice = env.authenticatedContext('alice', {
      email: 'test.user@ensh.dz',
      email_verified: true
    })
    await assertFails(getDoc(doc(alice.firestore(), 'matricules', 'list')))
  })
})
