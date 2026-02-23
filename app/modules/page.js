"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

const modules = [
  {
    id: 1,
    title: "Strong Passwords",
    description: "Learn why strong passwords matter and how to create them",
    icon: "🔐",
    color: "#ffba49"
  },
  {
    id: 2,
    title: "Email Phishing & Smishing",
    description: "Recognize and avoid phishing attacks via email and SMS",
    icon: "🎣",
    color: "#20a39e"
  },
  {
    id: 3,
    title: "Ransomware & Fake Websites",
    description: "Stay alert against ransomware and URL spoofing attacks",
    icon: "🛡️",
    color: "#ef5b5b"
  }
];

function ModuleCard({ module, onClick, isCompleted }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="module-card"
      style={{
        opacity: module.disabled || isCompleted ? 0.7 : 1,
        cursor: module.disabled || isCompleted ? "not-allowed" : "pointer",
        background: isHovered && !module.disabled && !isCompleted
          ? `linear-gradient(135deg, rgba(35, 0, 30, 0.9) 0%, rgba(${hexToRgb(module.color)}, 0.15) 100%)`
          : "rgba(35, 0, 30, 0.7)",
        border: `3px solid ${isHovered && !module.disabled && !isCompleted ? module.color : isCompleted ? "rgba(32, 163, 158, 0.5)" : "rgba(255, 186, 73, 0.3)"}`,
        transform: isHovered && !module.disabled && !isCompleted ? "translateY(-10px) scale(1.02)" : "translateY(0) scale(1)",
        boxShadow: isHovered && !module.disabled && !isCompleted
          ? `0 15px 40px rgba(${hexToRgb(module.color)}, 0.35), 0 0 50px rgba(${hexToRgb(module.color)}, 0.2), inset 0 2px 0 rgba(255, 255, 255, 0.08)`
          : isCompleted
            ? "0 5px 25px rgba(32, 163, 158, 0.2)"
            : "0 5px 25px rgba(0, 0, 0, 0.4)",
        transition: "all 0.3s ease",
        position: "relative",
        overflow: "hidden"
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Animated glow effect on hover */}
      {isHovered && !module.disabled && (
        <>
          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "3px",
            background: `linear-gradient(90deg, transparent, ${module.color}, transparent)`,
            animation: "shimmer 2s infinite"
          }} />
          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: `radial-gradient(circle at 50% 50%, rgba(${hexToRgb(module.color)}, 0.1) 0%, transparent 70%)`,
            pointerEvents: "none"
          }} />
        </>
      )}

      {/* Icon with glow */}
      <div style={{ 
        fontSize: "72px", 
        marginBottom: "24px",
        filter: isHovered && !module.disabled 
          ? `drop-shadow(0 0 25px ${module.color})` 
          : "drop-shadow(0 4px 8px rgba(0, 0, 0, 0.5))",
        transition: "all 0.3s ease",
        transform: isHovered && !module.disabled ? "scale(1.15) rotate(5deg)" : "scale(1) rotate(0deg)"
      }}>
        {module.icon}
      </div>

      {/* Module number badge */}
      <div style={{
        position: "absolute",
        top: "20px",
        right: "20px",
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        background: `rgba(${hexToRgb(module.color)}, 0.2)`,
        border: `2px solid ${module.color}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: module.color,
        fontSize: "16px",
        fontWeight: "700",
        fontFamily: "monospace",
        boxShadow: isHovered && !module.disabled ? `0 0 20px ${module.color}60` : "none",
        transition: "all 0.3s ease"
      }}>
        {module.id}
      </div>

      <h2 style={{ 
        color: "#ffffff", 
        marginBottom: "10px", 
        fontSize: "22px", 
        textTransform: "uppercase", 
        letterSpacing: "1.5px",
        fontWeight: "700",
        textShadow: isHovered && !module.disabled ? `0 0 15px ${module.color}60, 0 2px 4px rgba(0, 0, 0, 0.5)` : "0 2px 4px rgba(0, 0, 0, 0.5)",
        transition: "all 0.3s ease"
      }}>
        {module.title}
      </h2>

      <p style={{ 
        color: "var(--cool-steel)", 
        marginBottom: "30px", 
        lineHeight: "1.7",
        fontSize: "14px"
      }}>
        {module.description}
      </p>

      {!module.disabled && !isCompleted && (
        <button 
          className="btn btn-primary" 
          style={{ 
            width: "100%",
            background: isHovered 
              ? `linear-gradient(135deg, ${module.color} 0%, ${adjustColor(module.color, -15)} 100%)`
              : `linear-gradient(135deg, ${adjustColor(module.color, -10)} 0%, ${adjustColor(module.color, -20)} 100%)`,
            color: "var(--midnight-violet)",
            border: "none",
            boxShadow: isHovered 
              ? `0 6px 20px rgba(${hexToRgb(module.color)}, 0.5), 0 0 30px rgba(${hexToRgb(module.color)}, 0.3)`
              : `0 4px 12px rgba(${hexToRgb(module.color)}, 0.3)`,
            transition: "all 0.3s ease",
            fontWeight: "700",
            fontSize: "14px",
            padding: "14px"
          }}
        >
          START MISSION →
        </button>
      )}

      {isCompleted && (
        <div style={{ 
          padding: "14px", 
          background: "rgba(32, 163, 158, 0.15)", 
          borderRadius: "10px",
          border: "2px solid rgba(32, 163, 158, 0.4)",
          color: "var(--light-sea-green)",
          textAlign: "center",
          fontFamily: "monospace",
          fontSize: "13px",
          fontWeight: "700",
          letterSpacing: "1.5px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px"
        }}>
          <span style={{ fontSize: "18px" }}>✓</span>
          COMPLETED
        </div>
      )}

      {module.disabled && !isCompleted && (
        <div style={{ 
          padding: "14px", 
          background: "rgba(239, 91, 91, 0.15)", 
          borderRadius: "10px",
          border: "2px solid rgba(239, 91, 91, 0.4)",
          color: "var(--vibrant-coral)",
          textAlign: "center",
          fontFamily: "monospace",
          fontSize: "13px",
          fontWeight: "700",
          letterSpacing: "1.5px"
        }}>
          🔒 LOCKED
        </div>
      )}
    </div>
  );
}

function NavButton({ href, children, color, icon, onClick }) {
  const [isHovered, setIsHovered] = useState(false);

  const content = (
    <button 
      className="btn" 
      style={{ 
        background: isHovered 
          ? `rgba(${hexToRgb(color)}, 0.25)` 
          : `rgba(${hexToRgb(color)}, 0.15)`,
        color: color,
        border: `2px solid ${isHovered ? color : color + "80"}`,
        transition: "all 0.3s ease",
        transform: isHovered ? "translateY(-3px)" : "translateY(0)",
        boxShadow: isHovered 
          ? `0 6px 16px rgba(${hexToRgb(color)}, 0.4), 0 0 25px rgba(${hexToRgb(color)}, 0.2)` 
          : "0 2px 8px rgba(0, 0, 0, 0.3)",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        fontWeight: "700"
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}

// Helper functions
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result 
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "255, 186, 73";
}

function adjustColor(hex, percent) {
  const num = parseInt(hex.replace("#",""), 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.max(0, Math.min(255, (num >> 16) + amt));
  const G = Math.max(0, Math.min(255, (num >> 8 & 0x00FF) + amt));
  const B = Math.max(0, Math.min(255, (num & 0x0000FF) + amt));
  return "#" + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}

export default function Modules() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [userData, setUserData] = useState(null);
  const [completedModules, setCompletedModules] = useState(new Set());

  useEffect(() => {
    if (status === "loading") return;
    if (!session) {
      router.push("/auth/signin");
    } else if (!session.user.onboardingCompleted) {
      router.push("/onboarding");
    }
  }, [session, status, router]);

  useEffect(() => {
    if (session) {
      fetch("/api/profile")
        .then(res => res.json())
        .then(data => {
          setUserData(data);
          // Extract completed module IDs from quiz history
          const completed = new Set(
            data.quizHistory?.map(quiz => {
              // Extract module ID from module name or store it in quiz history
              const moduleMap = {
                "Strong Passwords": 1,
                "Email Phishing & Smishing": 2,
                "Ransomware Attacks & Fake Websites": 3
              };
              return moduleMap[quiz.moduleName];
            }).filter(Boolean) || []
          );
          setCompletedModules(completed);
        });
    }
  }, [session]);

  if (!session) return null;

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      {/* Gamey atmospheric background elements */}
      <div style={{
        position: "fixed",
        top: "10%",
        right: "5%",
        width: "550px",
        height: "550px",
        background: "radial-gradient(circle, rgba(255, 186, 73, 0.1) 0%, transparent 70%)",
        borderRadius: "50%",
        filter: "blur(90px)",
        pointerEvents: "none",
        zIndex: 0,
        animation: "float 8s ease-in-out infinite"
      }} />
      <div style={{
        position: "fixed",
        bottom: "15%",
        left: "8%",
        width: "450px",
        height: "450px",
        background: "radial-gradient(circle, rgba(32, 163, 158, 0.08) 0%, transparent 70%)",
        borderRadius: "50%",
        filter: "blur(90px)",
        pointerEvents: "none",
        zIndex: 0,
        animation: "float 10s ease-in-out infinite reverse"
      }} />
      <div style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        width: "400px",
        height: "400px",
        background: "radial-gradient(circle, rgba(239, 91, 91, 0.06) 0%, transparent 70%)",
        borderRadius: "50%",
        filter: "blur(80px)",
        pointerEvents: "none",
        zIndex: 0,
        animation: "float 9s ease-in-out infinite"
      }} />

      <div className="container" style={{ paddingTop: "40px", position: "relative", zIndex: 1 }}>
        {/* Header with enhanced glassmorphism */}
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          marginBottom: "50px",
          padding: "28px 36px",
          background: "rgba(35, 0, 30, 0.85)",
          borderRadius: "18px",
          border: "3px solid rgba(255, 186, 73, 0.4)",
          backdropFilter: "blur(25px)",
          boxShadow: "0 6px 30px rgba(0, 0, 0, 0.5), 0 0 50px rgba(255, 186, 73, 0.15), inset 0 2px 0 rgba(255, 186, 73, 0.1)",
          position: "relative",
          overflow: "hidden"
        }}>
          {/* Decorative corner accent */}
          <div style={{
            position: "absolute",
            top: "12px",
            left: "12px",
            width: "25px",
            height: "25px",
            borderTop: "3px solid var(--sunflower-gold)",
            borderLeft: "3px solid var(--sunflower-gold)",
            opacity: 0.7
          }} />
          <div style={{
            position: "absolute",
            bottom: "12px",
            right: "12px",
            width: "25px",
            height: "25px",
            borderBottom: "3px solid var(--light-sea-green)",
            borderRight: "3px solid var(--light-sea-green)",
            opacity: 0.7
          }} />

          <div>
            <h1 style={{ 
              color: "#ffffff", 
              fontSize: "34px", 
              marginBottom: "10px",
              fontWeight: "700",
              letterSpacing: "2px",
              textTransform: "uppercase",
              textShadow: "0 0 25px rgba(255, 186, 73, 0.5), 0 2px 4px rgba(0, 0, 0, 0.5)"
            }}>
              CYBER SECURITY HQ
            </h1>
            <div style={{ 
              color: "var(--cool-steel)", 
              fontSize: "14px",
              fontFamily: "monospace",
              display: "flex",
              alignItems: "center",
              gap: "10px"
            }}>
              <span style={{ color: "var(--light-sea-green)" }}>&gt;</span>
              <span>Select your training module</span>
              <span style={{ 
                marginLeft: "12px",
                padding: "5px 14px",
                background: "rgba(255, 186, 73, 0.15)",
                borderRadius: "6px",
                border: "2px solid rgba(255, 186, 73, 0.3)",
                fontSize: "12px",
                color: "var(--sunflower-gold)",
                fontWeight: "700"
              }}>
                {modules.length} MISSIONS
              </span>
            </div>
          </div>

          <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
            {session?.user?.image && (
              <div style={{
                position: "relative",
                width: "52px",
                height: "52px"
              }}>
                <img 
                  src={session.user.image} 
                  alt="Profile"
                  referrerPolicy="no-referrer"
                  style={{ 
                    width: "52px", 
                    height: "52px", 
                    borderRadius: "50%", 
                    objectFit: "cover",
                    border: "3px solid var(--sunflower-gold)",
                    boxShadow: "0 0 20px rgba(255, 186, 73, 0.5), 0 4px 12px rgba(0, 0, 0, 0.4)"
                  }}
                />
                <div style={{
                  position: "absolute",
                  bottom: "0",
                  right: "0",
                  width: "16px",
                  height: "16px",
                  background: "var(--light-sea-green)",
                  borderRadius: "50%",
                  border: "3px solid var(--midnight-violet)",
                  boxShadow: "0 0 12px rgba(32, 163, 158, 0.8)"
                }} />
              </div>
            )}
            <NavButton href="/profile" color="#ffba49" icon="👤">
              PROFILE
            </NavButton>
            <NavButton href="/leaderboard" color="#20a39e" icon="🏆">
              LEADERBOARD
            </NavButton>
            <NavButton 
              color="#ef5b5b" 
              icon="🚪"
              onClick={() => signOut({ callbackUrl: "/auth/signin" })}
            >
              LOGOUT
            </NavButton>
          </div>
        </div>

        {/* Modules grid */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
          gap: "32px",
          marginBottom: "60px"
        }}>
          {modules.map((module) => {
            const isCompleted = completedModules.has(module.id);
            return (
              <ModuleCard
                key={module.id}
                module={module}
                isCompleted={isCompleted}
                onClick={() => {
                  if (!module.disabled && !isCompleted) {
                    router.push(`/modules/${module.id}`);
                  }
                }}
              />
            );
          })}
        </div>
      </div>

      <style jsx>{`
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
            transform: translateY(-25px);
          }
        }
      `}</style>
    </div>
  );
}
