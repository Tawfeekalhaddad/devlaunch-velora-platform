export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
}

export interface UserSession {
  uid: string;
  email: string;
  plan: "free" | "pro" | "enterprise";
}

export function createSessionPayload(uid: string, email: string): UserSession {
  return { uid, email, plan: "pro" };
}
