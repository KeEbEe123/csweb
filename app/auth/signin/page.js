"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SignIn() {
  const { data: session } = useSession();
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (session) {
      if (!session.user.onboardingCompleted) {
        router.push("/onboarding");
      } else {
        router.push("/modules");
      }
    }
  }, [session, router]);

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      padding: "20px",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Gamey atmospheric background elements */}
      <div style={{
        position: "absolute",
        top: "15%",
        left: "8%",
        width: "450px",
        height: "450px",
        background: "radial-gradient(circle, rgba(255, 186, 73, 0.12) 0%, transparent 70%)",
        borderRadius: "50%",
        filter: "blur(70px)",
        pointerEvents: "none",
        animation: "float 6s ease-in-out infinite"
      }} />
      <div style={{
        position: "absolute",
        bottom: "15%",
        right: "10%",
        width: "400px",
        height: "400px",
        background: "radial-gradient(circle, rgba(32, 163, 158, 0.1) 0%, transparent 70%)",
        borderRadius: "50%",
        filter: "blur(70px)",
        pointerEvents: "none",
        animation: "float 8s ease-in-out infinite reverse"
      }} />
      <div style={{
        position: "absolute",
        top: "50%",
        right: "20%",
        width: "300px",
        height: "300px",
        background: "radial-gradient(circle, rgba(239, 91, 91, 0.08) 0%, transparent 70%)",
        borderRadius: "50%",
        filter: "blur(60px)",
        pointerEvents: "none",
        animation: "float 7s ease-in-out infinite"
      }} />

      <div style={{
        maxWidth: "500px",
        width: "100%",
        textAlign: "center",
        position: "relative",
        zIndex: 1
      }}>
        {/* Main card with enhanced glassmorphism */}
        <div style={{
          background: "rgba(35, 0, 30, 0.85)",
          borderRadius: "20px",
          padding: "50px 45px",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.6), 0 0 60px rgba(255, 186, 73, 0.15), inset 0 2px 0 rgba(255, 186, 73, 0.1)",
          border: "3px solid rgba(255, 186, 73, 0.4)",
          backdropFilter: "blur(25px)",
          position: "relative",
          overflow: "hidden"
        }}>
          {/* Decorative corner accents */}
          <div style={{
            position: "absolute",
            top: "15px",
            left: "15px",
            width: "30px",
            height: "30px",
            borderTop: "3px solid var(--sunflower-gold)",
            borderLeft: "3px solid var(--sunflower-gold)",
            opacity: 0.6
          }} />
          <div style={{
            position: "absolute",
            top: "15px",
            right: "15px",
            width: "30px",
            height: "30px",
            borderTop: "3px solid var(--light-sea-green)",
            borderRight: "3px solid var(--light-sea-green)",
            opacity: 0.6
          }} />
          <div style={{
            position: "absolute",
            bottom: "15px",
            left: "15px",
            width: "30px",
            height: "30px",
            borderBottom: "3px solid var(--vibrant-coral)",
            borderLeft: "3px solid var(--vibrant-coral)",
            opacity: 0.6
          }} />
          <div style={{
            position: "absolute",
            bottom: "15px",
            right: "15px",
            width: "30px",
            height: "30px",
            borderBottom: "3px solid var(--sunflower-gold)",
            borderRight: "3px solid var(--sunflower-gold)",
            opacity: 0.6
          }} />

          {/* Glowing icon with depth */}
          <div style={{
            fontSize: "80px",
            marginBottom: "28px",
            filter: "drop-shadow(0 0 25px rgba(255, 186, 73, 0.5))",
            animation: "pulse 3s ease-in-out infinite"
          }}>
            🔐
          </div>

          {/* Title with hierarchy */}
          <h1 style={{
            marginBottom: "10px",
            color: "#ffffff",
            fontSize: "32px",
            fontWeight: "700",
            letterSpacing: "2px",
            textTransform: "uppercase",
            textShadow: "0 0 25px rgba(255, 186, 73, 0.6), 0 2px 4px rgba(0, 0, 0, 0.5)"
          }}>
            CYBER SECURITY
          </h1>
          <h2 style={{
            marginBottom: "16px",
            color: "var(--sunflower-gold)",
            fontSize: "18px",
            fontWeight: "600",
            letterSpacing: "3px",
            textTransform: "uppercase",
            textShadow: "0 0 15px rgba(255, 186, 73, 0.4)"
          }}>
            TRAINING ARENA
          </h2>

          {/* Terminal-style subtitle */}
          <div style={{
            color: "var(--cool-steel)",
            marginBottom: "40px",
            fontSize: "13px",
            fontFamily: "monospace",
            padding: "14px",
            background: "rgba(0, 0, 0, 0.5)",
            borderRadius: "8px",
            border: "2px solid rgba(255, 186, 73, 0.2)",
            boxShadow: "inset 0 2px 8px rgba(0, 0, 0, 0.4)"
          }}>
            <span style={{ color: "var(--light-sea-green)" }}>&gt;</span> Initialize secure authentication protocol...
          </div>

          {/* Stateful button with enhanced glow effect */}
          <button
            onClick={() => signIn("google", { callbackUrl: "/modules" })}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
              width: "100%",
              padding: "18px 28px",
              border: `3px solid ${isHovered ? "var(--sunflower-gold)" : "rgba(255, 186, 73, 0.5)"}`,
              borderRadius: "10px",
              fontSize: "15px",
              cursor: "pointer",
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: "700",
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "14px",
              background: isHovered 
                ? "linear-gradient(135deg, rgba(255, 186, 73, 0.25) 0%, rgba(32, 163, 158, 0.2) 100%)"
                : "rgba(35, 0, 30, 0.9)",
              color: "#ffffff",
              transition: "all 0.3s ease",
              transform: isHovered ? "translateY(-3px) scale(1.02)" : "translateY(0) scale(1)",
              boxShadow: isHovered 
                ? "0 10px 30px rgba(255, 186, 73, 0.4), 0 0 40px rgba(255, 186, 73, 0.2), inset 0 2px 0 rgba(255, 255, 255, 0.15)"
                : "0 5px 15px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
              position: "relative",
              overflow: "hidden"
            }}
          >
            {/* Button glow effect */}
            {isHovered && (
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "linear-gradient(90deg, transparent, rgba(255, 186, 73, 0.3), transparent)",
                animation: "shimmer 1.5s infinite"
              }} />
            )}
            <svg width="24" height="24" viewBox="0 0 24 24" style={{ position: "relative", zIndex: 1 }}>
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span style={{ position: "relative", zIndex: 1 }}>AUTHENTICATE WITH GOOGLE</span>
          </button>

          {/* Security badge with enhanced styling */}
          <div style={{
            marginTop: "36px",
            padding: "18px 24px",
            background: "rgba(255, 186, 73, 0.12)",
            borderRadius: "12px",
            border: "2px solid rgba(255, 186, 73, 0.35)",
            boxShadow: "inset 0 2px 0 rgba(255, 186, 73, 0.15), 0 4px 12px rgba(0, 0, 0, 0.3)"
          }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "14px",
              color: "var(--sunflower-gold)",
              fontSize: "12px",
              fontFamily: "monospace",
              fontWeight: "700",
              letterSpacing: "1.5px"
            }}>
              <span style={{ fontSize: "18px" }}>🛡️</span>
              <span>SECURE</span>
              <span style={{ color: "rgba(255, 186, 73, 0.5)" }}>•</span>
              <span>ENCRYPTED</span>
              <span style={{ color: "rgba(255, 186, 73, 0.5)" }}>•</span>
              <span>PROTECTED</span>
            </div>
          </div>
        </div>

        {/* Gamey footer text */}
        <p style={{
          marginTop: "28px",
          color: "var(--cool-steel)",
          fontSize: "13px",
          fontFamily: "monospace",
          textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)"
        }}>
          ⚡ Powered by next-gen security protocols ⚡
        </p>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            filter: drop-shadow(0 0 25px rgba(255, 186, 73, 0.5));
          }
          50% {
            transform: scale(1.08);
            filter: drop-shadow(0 0 35px rgba(255, 186, 73, 0.7));
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </div>
  );
}
