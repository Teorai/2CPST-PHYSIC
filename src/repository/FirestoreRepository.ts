import { initializeApp, type FirebaseOptions } from 'firebase/app'
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore'
import { seedData } from '../data/seed'
import type { LearningData } from '../domain/types'
import type { Repository } from './Repository'

/** Optional adapter. Configure VITE_FIREBASE_* values and provision rules before use. */
export class FirestoreRepository implements Repository {
  private readonly firestore
  constructor(config: FirebaseOptions, private readonly documentId = 'default') {
    this.firestore = getFirestore(initializeApp(config))
  }

  async getLearningData(): Promise<LearningData> {
    const snapshot = await getDoc(doc(this.firestore, 'learningContent', this.documentId))
    return snapshot.exists() ? snapshot.data() as LearningData : structuredClone(seedData)
  }

  async saveLearningData(data: LearningData): Promise<void> {
    await setDoc(doc(this.firestore, 'learningContent', this.documentId), data)
  }
}
