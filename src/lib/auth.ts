import { getFirebaseAdminAuth } from "@/lib/firebase/admin";

export async function verifyIdTokenFromRequest(request: Request) {
  const header = request.headers.get("authorization");

  if (!header?.startsWith("Bearer ")) {
    throw new Error("Missing bearer token");
  }

  const token = header.slice("Bearer ".length);
  const auth = getFirebaseAdminAuth();
  return auth.verifyIdToken(token);
}
