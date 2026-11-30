// Custom Authentication Module for Veritas-Eagles
// Uses hardcoded admin credentials + stateless JWT tokens
// NO kv_store dependency — completely self-contained

const ADMIN_EMAIL = "leadstrategist@veritaseagles.org";
const ADMIN_PASSWORD = "VERITAS2025";
const ADMIN_NAME = "Richard Olatunde";

// Embedded JWT signing secret (server-side only)
const JWT_SECRET = "ve-make-fcf30b1c-jwt-secret-2025-xK9pQmLrVeN";

export interface User {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: string;
  role: string;
}

export interface Session {
  token: string;
  userId: string;
  email: string;
  name: string;
  createdAt: string;
  expiresAt: string;
}

// SHA-256 password hash using Web Crypto API
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

// base64url helpers
function b64url(str: string): string {
  return btoa(str).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
function fromb64url(str: string): string {
  return atob(str.replace(/-/g, "+").replace(/_/g, "/"));
}

// Sign a stateless JWT with HMAC-SHA256
async function signJWT(payload: Record<string, any>): Promise<string> {
  const header = b64url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = b64url(JSON.stringify(payload));
  const unsigned = `${header}.${body}`;

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(JWT_SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuffer = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(unsigned));
  const sig = btoa(String.fromCharCode(...new Uint8Array(sigBuffer)))
    .replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");

  return `${unsigned}.${sig}`;
}

// Verify a JWT and return its payload
async function verifyJWT(token: string): Promise<Record<string, any>> {
  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("Malformed token");

  const [header, body, sig] = parts;
  const unsigned = `${header}.${body}`;

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(JWT_SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"]
  );

  const sigBytes = Uint8Array.from(fromb64url(sig), (c) => c.charCodeAt(0));
  const valid = await crypto.subtle.verify("HMAC", key, sigBytes, new TextEncoder().encode(unsigned));
  if (!valid) throw new Error("Invalid token signature");

  const payload = JSON.parse(fromb64url(body));
  if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
    throw new Error("Token expired");
  }
  return payload;
}

// No-op — credentials are hardcoded, no seeding required
export async function seedAdminUser(): Promise<void> {
  console.log("✅ Admin credentials are hardcoded — seeding not required.");
}

// createUser is not supported in hardcoded mode
export async function createUser(
  email: string,
  _password: string,
  _name: string
): Promise<{ success: boolean; error?: string; user?: User }> {
  return {
    success: false,
    error: "Additional admin accounts must be configured server-side.",
  };
}

// Authenticate against hardcoded admin credentials and return a stateless JWT session
export async function authenticateUser(
  email: string,
  password: string
): Promise<{ success: boolean; error?: string; session?: Session }> {
  try {
    if (email.toLowerCase().trim() !== ADMIN_EMAIL) {
      return { success: false, error: "Invalid email or password" };
    }

    const inputHash = await hashPassword(password);
    const correctHash = await hashPassword(ADMIN_PASSWORD);

    if (inputHash !== correctHash) {
      return { success: false, error: "Invalid email or password" };
    }

    const now = Math.floor(Date.now() / 1000);
    const exp = now + 7 * 24 * 60 * 60; // 7 days

    const token = await signJWT({
      sub: "admin_001",
      email: ADMIN_EMAIL,
      name: ADMIN_NAME,
      role: "admin",
      iat: now,
      exp,
    });

    const session: Session = {
      token,
      userId: "admin_001",
      email: ADMIN_EMAIL,
      name: ADMIN_NAME,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(exp * 1000).toISOString(),
    };

    console.log("✅ Admin authenticated via JWT:", ADMIN_EMAIL);
    return { success: true, session };
  } catch (error) {
    console.error("💥 Error authenticating user:", error);
    return { success: false, error: "Authentication failed" };
  }
}

// Verify a JWT session token (stateless — no DB lookup needed)
export async function verifySession(
  token: string
): Promise<{
  success: boolean;
  error?: string;
  user?: { id: string; email: string; name: string; role: string };
}> {
  try {
    if (!token) return { success: false, error: "No token provided" };

    const payload = await verifyJWT(token);
    return {
      success: true,
      user: {
        id: payload.sub ?? "admin_001",
        email: payload.email,
        name: payload.name,
        role: "admin",
      },
    };
  } catch (error) {
    console.error("💥 Error verifying session:", error);
    return { success: false, error: "Invalid or expired session" };
  }
}

// Logout is client-side with stateless JWT (client discards the token)
export async function logout(_token: string): Promise<{ success: boolean }> {
  return { success: true };
}

// Password reset — not available in hardcoded-credential mode
export async function createResetToken(
  _email: string
): Promise<{ success: boolean; error?: string; token?: string }> {
  // Return success silently to avoid revealing account existence
  return { success: true };
}

export async function resetPassword(
  _token: string,
  _newPassword: string
): Promise<{ success: boolean; error?: string }> {
  return {
    success: false,
    error: "Password reset requires a direct server update. Contact your system administrator.",
  };
}
