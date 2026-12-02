import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

function adminApp() {
  if (getApps().length) return getApps()[0];
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n');
  if (!projectId || !clientEmail || !privateKey) throw new Error('Firebase Admin credentials are not configured.');
  return initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) });
}
export function adminServices() { const app = adminApp(); return { auth: getAuth(app), db: getFirestore(app) }; }
export async function verifiedUser(request: Request, role?: 'admin' | 'moderator') {
  const authHeader = request.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) throw new Error('Sign in to continue.');
  const { auth } = adminServices();
  const decoded = await auth.verifyIdToken(authHeader.slice(7));
  if (role && decoded[role] !== true && !(role === 'moderator' && decoded.admin === true)) throw new Error('You do not have permission to perform this action.');
  return decoded;
}
