import { getSession } from "./session";
import { redirect } from "next/navigation";

export async function requireAuth(redirectTo = "/login") {
  const session = await getSession();
  if (!session.userId) redirect(redirectTo);
  return session;
}

export async function requireAdmin() {
  const session = await getSession();
  if (!session.userId || session.role !== "ADMIN") redirect("/login");
  return session;
}

export async function getOptionalSession() {
  const session = await getSession();
  return session.userId ? session : null;
}
