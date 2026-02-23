"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";

function NavButton({ href, children, color, icon, onClick }) {
  const [isHovered, setIsHovered] = useState(false);

  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
      ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
      : "255, 186, 73";
  };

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

function StatCard({ label, value, color = "#ffba49", icon }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      style={{
        padding: "26px",
        background: isHovered 
          ? `rgba(${hexToRgb(color)}, 0.18)` 
          : `rgba(${hexToRgb(color)}, 0.12)`,
        borderRadius: "14px",
        border: `2px solid ${isHovered ? color : `rgba(${hexToRgb(color)}, 0.35)`}`,
        boxShadow: isHovered 
          ? `0 10px 30px rgba(${hexToRgb(color)}, 0.3), 0 0 40px rgba(${hexToRgb(color)}, 0.15), inset 0 2px 0 rgba(255, 255, 255, 0.08)`
          : "0 4px 15px rgba(0, 0, 0, 0.4)",
        transition: "all 0.3s ease",
        transform: isHovered ? "translateY(-6px)" : "translateY(0)",
        position: "relative",
        overflow: "hidden"
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {icon && (
        <div style={{
          fontSize: "28px",
          marginBottom: "14px",
          filter: isHovered ? `drop-shadow(0 0 12px ${color})` : "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.5))",
          transition: "all 0.3s ease"
        }}>
          {icon}
        </div>
      )}
      <div style={{ 
        color: "var(--cool-steel)", 
        fontSize: "11px", 
        textTransform: "uppercase", 
        letterSpacing: "1.5px", 
        marginBottom: "12px",
        fontWeight: "700"
      }}>
        {label}
      </div>
      <div style={{ 
        color: color, 
        fontSize: "32px", 
        fontWeight: "700",
        fontFamily: "monospace",
        textShadow: isHovered ? `0 0 15px ${color}60, 0 2px 4px rgba(0, 0, 0, 0.5)` : "0 2px 4px rgba(0, 0, 0, 0.5)",
        transition: "all 0.3s ease"
      }}>
        {value}
      </div>
    </div>
  );
}

function MissionHistoryCard({ quiz, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const scoreColor = quiz.score === quiz.totalQuestions 
    ? "#20a39e" 
    : quiz.score >= quiz.totalQuestions / 2 
      ? "#ffba49" 
      : "#ef5b5b";
  const percentage = Math.round((quiz.score / quiz.totalQuestions) * 100);

  return (
    <div 
      style={{
        padding: "26px",
        border: `2px solid ${isHovered ? scoreColor : "rgba(255, 186, 73, 0.3)"}`,
        borderRadius: "14px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: isHovered 
          ? `rgba(${hexToRgb(scoreColor)}, 0.15)` 
          : "rgba(35, 0, 30, 0.6)",
        transition: "all 0.3s ease",
        transform: isHovered ? "translateX(10px)" : "translateX(0)",
        boxShadow: isHovered 
          ? `0 6px 20px rgba(${hexToRgb(scoreColor)}, 0.3), 0 0 35px rgba(${hexToRgb(scoreColor)}, 0.15)` 
          : "0 2px 10px rgba(0, 0, 0, 0.3)",
        position: "relative",
        overflow: "hidden"
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Progress bar background */}
      <div style={{
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        width: `${percentage}%`,
        background: `linear-gradient(90deg, rgba(${hexToRgb(scoreColor)}, 0.12) 0%, transparent 100%)`,
        transition: "all 0.5s ease",
        zIndex: 0
      }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ 
          color: "#ffffff", 
          fontWeight: "700", 
          marginBottom: "10px", 
          fontSize: "17px",
          letterSpacing: "0.5px",
          textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)"
        }}>
          {quiz.moduleName}
        </div>
        <div style={{ 
          color: "var(--cool-steel)", 
          fontSize: "13px", 
          fontFamily: "monospace",
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }}>
          <span>📅</span>
          {new Date(quiz.completedAt).toLocaleDateString()}
          <span style={{ color: "rgba(255, 186, 73, 0.5)" }}>•</span>
          <span>🕐</span>
          {new Date(quiz.completedAt).toLocaleTimeString()}
        </div>
      </div>

      <div style={{ 
        display: "flex", 
        alignItems: "center", 
        gap: "18px",
        position: "relative",
        zIndex: 1
      }}>
        <div style={{
          padding: "10px 18px",
          background: `rgba(${hexToRgb(scoreColor)}, 0.2)`,
          borderRadius: "10px",
          border: `2px solid ${scoreColor}`
        }}>
          <div style={{ 
            color: scoreColor, 
            fontSize: "11px",
            fontWeight: "700",
            marginBottom: "6px",
            textAlign: "center",
            fontFamily: "monospace",
            letterSpacing: "1px"
          }}>
            ACCURACY
          </div>
          <div style={{ 
            color: scoreColor, 
            fontSize: "22px", 
            fontWeight: "700",
            fontFamily: "monospace",
            textAlign: "center",
            textShadow: isHovered ? `0 0 12px ${scoreColor}80` : "none"
          }}>
            {percentage}%
          </div>
        </div>
        <div style={{ 
          color: scoreColor, 
          fontSize: "36px", 
          fontWeight: "700",
          fontFamily: "monospace",
          textShadow: isHovered ? `0 0 15px ${scoreColor}80, 0 2px 4px rgba(0, 0, 0, 0.5)` : "0 2px 4px rgba(0, 0, 0, 0.5)",
          transition: "all 0.3s ease"
        }}>
          {quiz.score}/{quiz.totalQuestions}
        </div>
      </div>
    </div>
  );
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result 
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "255, 186, 73";
}

export default function Profile() {
  const { data: session } = useSession();
  const router = useRouter();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    if (!session) {
      router.push("/auth/signin");
      return;
    }

    fetch("/api/profile")
      .then(res => res.json())
      .then(data => setUserData(data));
  }, [session, router]);

  if (!session || !userData) {
    return (
      <div style={{ 
        minHeight: "100vh", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center",
        position: "relative"
      }}>
        {/* Loading animation */}
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: "70px",
            height: "70px",
            border: "4px solid rgba(255, 186, 73, 0.2)",
            borderTop: "4px solid var(--sunflower-gold)",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            margin: "0 auto 24px",
            boxShadow: "0 0 30px rgba(255, 186, 73, 0.3)"
          }} />
          <div style={{ 
            color: "var(--sunflower-gold)", 
            fontSize: "15px",
            fontFamily: "monospace",
            letterSpacing: "2px",
            fontWeight: "700",
            textShadow: "0 0 15px rgba(255, 186, 73, 0.5)"
          }}>
            LOADING PROFILE...
          </div>
        </div>
        <style jsx>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  const completionRate = userData.quizHistory?.length 
    ? Math.round((userData.quizHistory.filter(q => q.score === q.totalQuestions).length / userData.quizHistory.length) * 100)
    : 0;

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      {/* Gamey atmospheric background elements */}
      <div style={{
        position: "fixed",
        top: "12%",
        left: "5%",
        width: "500px",
        height: "500px",
        background: "radial-gradient(circle, rgba(255, 186, 73, 0.1) 0%, transparent 70%)",
        borderRadius: "50%",
        filter: "blur(90px)",
        pointerEvents: "none",
        zIndex: 0,
        animation: "float 9s ease-in-out infinite"
      }} />
      <div style={{
        position: "fixed",
        bottom: "10%",
        right: "8%",
        width: "450px",
        height: "450px",
        background: "radial-gradient(circle, rgba(32, 163, 158, 0.08) 0%, transparent 70%)",
        borderRadius: "50%",
        filter: "blur(90px)",
        pointerEvents: "none",
        zIndex: 0,
        animation: "float 11s ease-in-out infinite reverse"
      }} />

      <div className="container" style={{ paddingTop: "40px", position: "relative", zIndex: 1 }}>
        {/* Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "36px" }}>
          <NavButton href="/modules" color="#ffba49" icon="←">
            BACK TO HQ
          </NavButton>
          <NavButton color="#ef5b5b" icon="🚪" onClick={() => signOut({ callbackUrl: "/auth/signin" })}>
            LOGOUT
          </NavButton>
        </div>

        {/* Profile Header Card */}
        <div style={{
          background: "rgba(35, 0, 30, 0.85)",
          borderRadius: "18px",
          padding: "44px",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.6), 0 0 60px rgba(255, 186, 73, 0.15), inset 0 2px 0 rgba(255, 186, 73, 0.1)",
          border: "3px solid rgba(255, 186, 73, 0.4)",
          backdropFilter: "blur(25px)",
          marginBottom: "36px",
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
            bottom: "15px",
            right: "15px",
            width: "30px",
            height: "30px",
            borderBottom: "3px solid var(--light-sea-green)",
            borderRight: "3px solid var(--light-sea-green)",
            opacity: 0.6
          }} />

          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "36px", 
            marginBottom: "36px", 
            paddingBottom: "36px", 
            borderBottom: "2px solid rgba(255, 186, 73, 0.2)"
          }}>
            {userData.image && (
              <div style={{ position: "relative" }}>
                <img 
                  src={userData.image} 
                  alt="Profile" 
                  referrerPolicy="no-referrer"
                  style={{ 
                    width: "110px", 
                    height: "110px", 
                    borderRadius: "50%", 
                    objectFit: "cover",
                    border: "4px solid var(--sunflower-gold)",
                    boxShadow: "0 0 30px rgba(255, 186, 73, 0.6), 0 4px 15px rgba(0, 0, 0, 0.5)"
                  }}
                />
                {/* Online status indicator */}
                <div style={{
                  position: "absolute",
                  bottom: "6px",
                  right: "6px",
                  width: "24px",
                  height: "24px",
                  background: "var(--light-sea-green)",
                  borderRadius: "50%",
                  border: "4px solid var(--midnight-violet)",
                  boxShadow: "0 0 16px rgba(32, 163, 158, 0.9)"
                }} />
              </div>
            )}
            <div style={{ flex: 1 }}>
              <h1 style={{ 
                color: "#ffffff", 
                marginBottom: "10px",
                fontSize: "36px",
                fontWeight: "700",
                letterSpacing: "1px",
                textShadow: "0 0 25px rgba(255, 186, 73, 0.5), 0 2px 4px rgba(0, 0, 0, 0.5)"
              }}>
                {userData.name}
              </h1>
              <div style={{ 
                color: "var(--cool-steel)",
                fontSize: "15px",
                fontFamily: "monospace",
                display: "flex",
                alignItems: "center",
                gap: "10px"
              }}>
                <span style={{ color: "var(--sunflower-gold)" }}>✉</span>
                {userData.email}
              </div>
            </div>
            {/* Rank badge */}
            <div style={{
              padding: "18px 28px",
              background: "linear-gradient(135deg, rgba(255, 186, 73, 0.2) 0%, rgba(32, 163, 158, 0.2) 100%)",
              borderRadius: "14px",
              border: "2px solid rgba(255, 186, 73, 0.4)",
              textAlign: "center",
              boxShadow: "0 4px 15px rgba(0, 0, 0, 0.3)"
            }}>
              <div style={{ 
                color: "var(--cool-steel)", 
                fontSize: "11px", 
                textTransform: "uppercase", 
                letterSpacing: "1.5px",
                marginBottom: "8px",
                fontWeight: "700"
              }}>
                Status
              </div>
              <div style={{ 
                color: "var(--sunflower-gold)", 
                fontSize: "18px", 
                fontWeight: "700",
                textTransform: "uppercase",
                textShadow: "0 0 12px rgba(255, 186, 73, 0.5)"
              }}>
                ACTIVE
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "22px"
          }}>
            <StatCard 
              label="Roll Number" 
              value={userData.rollNumber} 
              color="#ffba49"
              icon="🎓"
            />
            <StatCard 
              label="College" 
              value={userData.collegeName} 
              color="#20a39e"
              icon="🏛️"
            />
            <StatCard 
              label="Total Score" 
              value={userData.totalScore} 
              color="#ffba49"
              icon="⭐"
            />
            <StatCard 
              label="Completion Rate" 
              value={`${completionRate}%`} 
              color="#ef5b5b"
              icon="📊"
            />
          </div>
        </div>

        {/* Mission History */}
        <div style={{
          background: "rgba(35, 0, 30, 0.85)",
          borderRadius: "18px",
          padding: "44px",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.6), 0 0 60px rgba(255, 186, 73, 0.15), inset 0 2px 0 rgba(255, 186, 73, 0.1)",
          border: "3px solid rgba(255, 186, 73, 0.4)",
          backdropFilter: "blur(25px)"
        }}>
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "14px",
            marginBottom: "32px"
          }}>
            <h2 style={{ 
              color: "#ffffff", 
              textTransform: "uppercase", 
              letterSpacing: "1.5px", 
              fontSize: "22px",
              fontWeight: "700",
              textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)"
            }}>
              Mission History
            </h2>
            {userData.quizHistory?.length > 0 && (
              <div style={{
                padding: "6px 16px",
                background: "rgba(255, 186, 73, 0.2)",
                borderRadius: "8px",
                border: "2px solid rgba(255, 186, 73, 0.4)",
                color: "var(--sunflower-gold)",
                fontSize: "12px",
                fontWeight: "700",
                fontFamily: "monospace",
                letterSpacing: "1px"
              }}>
                {userData.quizHistory.length} COMPLETED
              </div>
            )}
          </div>
          
          {userData.quizHistory && userData.quizHistory.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              {userData.quizHistory.slice().reverse().map((quiz, index) => (
                <MissionHistoryCard key={index} quiz={quiz} index={index} />
              ))}
            </div>
          ) : (
            <div style={{ 
              color: "var(--cool-steel)", 
              textAlign: "center", 
              padding: "70px 40px",
              background: "rgba(35, 0, 30, 0.6)",
              borderRadius: "14px",
              border: "2px dashed rgba(255, 186, 73, 0.3)"
            }}>
              <div style={{ 
                fontSize: "72px", 
                marginBottom: "24px",
                filter: "grayscale(0.5) opacity(0.7)"
              }}>
                📊
              </div>
              <p style={{ 
                fontSize: "18px",
                marginBottom: "10px",
                color: "#ffffff",
                fontWeight: "700"
              }}>
                No missions completed yet
              </p>
              <p style={{ 
                fontSize: "14px",
                fontFamily: "monospace",
                color: "var(--cool-steel)"
              }}>
                Start your training journey now!
              </p>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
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
