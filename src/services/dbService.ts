import { 
  collection, 
  getDocs, 
  doc, 
  getDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  where,
  Timestamp,
  setDoc
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage, isRealFirebaseConfigured } from '../firebase';
import { BusinessApplication, ApplicationStatus } from '../types';

const COLLECTION_NAME = 'fast_jalna_applications';

// Initial sample data for Jalna local businesses if localStorage is empty
const INITIAL_APPLICATIONS: BusinessApplication[] = [
  {
    id: 'app-101',
    businessName: 'Shree Ganesh Handloom & Textiles',
    ownerName: 'Ramesh Kulkarni',
    phone: '9822123456',
    category: 'Retail & Clothing',
    address: 'Main Bazar, Jalna - 431203',
    description: 'Specializing in authentic Paithani sarees, traditional Maharashtrian wear, and handloom fabrics since 1985.',
    imageUrls: [
      'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80'
    ],
    status: 'approved',
    createdAt: Date.now() - 86400000 * 3,
    updatedAt: Date.now() - 86400000 * 2,
    adminNotes: 'High quality photos provided. Verified local store in Main Bazar.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    trackingCode: 'FJ-8492'
  },
  {
    id: 'app-102',
    businessName: 'Jalna Agro Seeds & Fertilizers',
    ownerName: 'Vijay Deshmukh',
    phone: '9423567890',
    category: 'Agriculture & Farming',
    address: 'MIDC Area, Jalna - 431213',
    description: 'Providing high-yield hybrid cotton seeds, organic fertilizers, and modern farming equipment to Jalna farmers.',
    imageUrls: [
      'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=800&q=80'
    ],
    status: 'in_production',
    createdAt: Date.now() - 86400000 * 2,
    updatedAt: Date.now() - 86400000,
    adminNotes: 'AI video generation script in progress.',
    trackingCode: 'FJ-3910'
  },
  {
    id: 'app-103',
    businessName: 'Navjeevan Sweet Home & Namkeen',
    ownerName: 'Santosh Gupta',
    phone: '9545112233',
    category: 'Food & Sweets',
    address: 'Station Road, Jalna',
    description: 'Famous for fresh Jalebi, Gulab Jamun, and Nagpur-style spicy namkeen prepared in pure ghee.',
    imageUrls: [
      'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80'
    ],
    status: 'pending',
    createdAt: Date.now() - 3600000 * 5,
    updatedAt: Date.now() - 3600000 * 5,
    trackingCode: 'FJ-5519'
  }
];

function getLocalStorageApps(): BusinessApplication[] {
  try {
    const data = localStorage.getItem('fast_jalna_apps');
    if (!data) {
      localStorage.setItem('fast_jalna_apps', JSON.stringify(INITIAL_APPLICATIONS));
      return INITIAL_APPLICATIONS;
    }
    return JSON.parse(data);
  } catch {
    return INITIAL_APPLICATIONS;
  }
}

function saveLocalStorageApps(apps: BusinessApplication[]) {
  try {
    localStorage.setItem('fast_jalna_apps', JSON.stringify(apps));
  } catch (err) {
    console.error('Error saving to localStorage', err);
  }
}

export async function fetchApplications(): Promise<BusinessApplication[]> {
  if (isRealFirebaseConfigured) {
    try {
      const q = query(collection(db, COLLECTION_NAME), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const apps: BusinessApplication[] = [];
      snapshot.forEach((docSnap: any) => {
        const data = docSnap.data();
        apps.push({
          id: docSnap.id,
          businessName: data.businessName,
          ownerName: data.ownerName,
          phone: data.phone,
          category: data.category || 'General',
          address: data.address,
          description: data.description,
          imageUrls: data.imageUrls || [],
          status: data.status || 'pending',
          createdAt: data.createdAt?.toMillis ? data.createdAt.toMillis() : (data.createdAt || Date.now()),
          updatedAt: data.updatedAt?.toMillis ? data.updatedAt.toMillis() : (data.updatedAt || Date.now()),
          adminNotes: data.adminNotes,
          videoUrl: data.videoUrl,
          trackingCode: data.trackingCode
        });
      });
      return apps;
    } catch (err) {
      console.warn('Firestore fetch failed, falling back to localStorage:', err);
      return getLocalStorageApps();
    }
  } else {
    return getLocalStorageApps();
  }
}

export async function submitApplication(
  appData: Omit<BusinessApplication, 'id' | 'status' | 'createdAt' | 'updatedAt' | 'trackingCode'>,
  imageFiles: File[]
): Promise<BusinessApplication> {
  // Generate tracking code e.g. FJ-7841
  const trackingCode = 'FJ-' + Math.floor(1000 + Math.random() * 9000);
  const now = Date.now();
  const id = 'app-' + Math.random().toString(36).substring(2, 9);

  let imageUrls: string[] = [];

  if (isRealFirebaseConfigured) {
    try {
      // Upload images to Firebase Storage
      for (let i = 0; i < imageFiles.length; i++) {
        const file = imageFiles[i];
        const storageRef = ref(storage, `business_photos/${id}/${Date.now()}_${file.name}`);
        const snapshot = await uploadBytes(storageRef, file);
        const downloadUrl = await getDownloadURL(snapshot.ref);
        imageUrls.push(downloadUrl);
      }

      const newAppDoc = {
        ...appData,
        imageUrls,
        status: 'pending' as ApplicationStatus,
        createdAt: Timestamp.fromMillis(now),
        updatedAt: Timestamp.fromMillis(now),
        trackingCode
      };

      await setDoc(doc(db, COLLECTION_NAME, id), newAppDoc);

      return {
        id,
        ...appData,
        imageUrls,
        status: 'pending',
        createdAt: now,
        updatedAt: now,
        trackingCode
      };
    } catch (err) {
      console.warn('Firebase submission failed, storing locally:', err);
    }
  }

  // Fallback to local file reader (Base64) or object URLs for demo
  for (let i = 0; i < imageFiles.length; i++) {
    const file = imageFiles[i];
    const base64 = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    });
    imageUrls.push(base64);
  }

  // If no images uploaded, add a default placeholder
  if (imageUrls.length === 0) {
    imageUrls.push('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80');
  }

  const newApp: BusinessApplication = {
    id,
    ...appData,
    imageUrls,
    status: 'pending',
    createdAt: now,
    updatedAt: now,
    trackingCode
  };

  const existing = getLocalStorageApps();
  saveLocalStorageApps([newApp, ...existing]);
  return newApp;
}

export async function updateApplicationStatus(
  id: string,
  status: ApplicationStatus,
  adminNotes?: string,
  videoUrl?: string
): Promise<void> {
  const updatedAt = Date.now();
  if (isRealFirebaseConfigured) {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      const updatePayload: any = {
        status,
        updatedAt: Timestamp.fromMillis(updatedAt)
      };
      if (adminNotes !== undefined) updatePayload.adminNotes = adminNotes;
      if (videoUrl !== undefined) updatePayload.videoUrl = videoUrl;
      await updateDoc(docRef, updatePayload);
      return;
    } catch (err) {
      console.warn('Firestore update failed, updating localStorage:', err);
    }
  }

  const apps = getLocalStorageApps();
  const updated = apps.map(app => {
    if (app.id === id) {
      return {
        ...app,
        status,
        updatedAt,
        ...(adminNotes !== undefined ? { adminNotes } : {}),
        ...(videoUrl !== undefined ? { videoUrl } : {})
      };
    }
    return app;
  });
  saveLocalStorageApps(updated);
}

export async function deleteApplication(id: string): Promise<void> {
  if (isRealFirebaseConfigured) {
    try {
      await deleteDoc(doc(db, COLLECTION_NAME, id));
      return;
    } catch (err) {
      console.warn('Firestore delete failed, deleting from localStorage:', err);
    }
  }

  const apps = getLocalStorageApps();
  const filtered = apps.filter(app => app.id !== id);
  saveLocalStorageApps(filtered);
}

export async function getApplicationByTracking(phoneOrCode: string): Promise<BusinessApplication | null> {
  const queryText = phoneOrCode.trim().toLowerCase();
  const apps = await fetchApplications();
  const found = apps.find(app => 
    app.phone.toLowerCase() === queryText || 
    app.trackingCode.toLowerCase() === queryText ||
    app.businessName.toLowerCase().includes(queryText)
  );
  return found || null;
}
