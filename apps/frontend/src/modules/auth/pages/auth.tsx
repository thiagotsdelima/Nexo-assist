"use client";
import { useRouter } from "next/navigation";
import Auth from "../components/auth";
import { AuthUser } from "../data";

export default function AuthPage() {
  const router = useRouter();

  const handleSignedIn = (user: AuthUser) => {
    router.push(`/called/${user.id}`);
  };

  return <Auth onSignedIn={handleSignedIn} />;
}
