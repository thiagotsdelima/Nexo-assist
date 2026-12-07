"use client";
import { AuthProvider } from "@/modules/auth/data";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}
