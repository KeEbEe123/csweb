"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return;
    
    if (!session) {
      router.push("/auth/signin");
    } else if (!session.user.onboardingCompleted) {
      router.push("/onboarding");
    } else {
      router.push("/modules");
    }
  }, [session, status, router]);

  return (
    <div style={{ 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center", 
      height: "100vh",
      color: "white"
    }}>
      <div>Loading...</div>
    </div>
  );
}
