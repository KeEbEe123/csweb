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

function LeaderboardRow({ user, index, isCurrentUser, onClick }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <tr 
      className="leaderboard-row"
      style={{ 
        background: isCurrentUser 
          ? "rgba(255, 186, 73, 0.15)" 
          : isHovered 
            ? "rgba(255, 186, 73, 0.08)"
            : "rgba(35, 0, 30, 0.5)",
        cursor: "pointer",
        transition: "all 0.3s ease",
        borderLeft: isCurrentUser ? "4px solid var(--sunflower-gold)" : "4px solid transparent",
        borderRadius: "8px"
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <td style={{ padding: "18px", borderRadius: "8px 0 0 8px" }}>
        <span style={{ 
          fontSize: "24px",
          fontWeight: "700",
          color: "#ffffff",
          textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)"
        }}>
          {index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`}
        </span>
      </td>
      <td style={{ padding: "18px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {user.image && (
            <img 
              src={user.image} 
              alt={user.name}
              referrerPolicy="no-referrer"
              style={{ 
                width: "40px", 
                height: "40px", 
                borderRadius: "50%", 
                objectFit: "cover",
                border: "2px solid var(--sunflower-gold)",
                boxShadow: "0 0 12px rgba(255, 186, 73, 0.4)"
              }}
            />
          )}
          <div>
            <span style={{ 
              color: "#ffffff", 
              fontWeight: "700",
              fontSize: "16px",
              textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)"
            }}>
              {user.name}
            </span>
            {isCurrentUser && (
              <span style={{ 
                marginLeft: "10px", 
                fontSize: "11px", 
                color: "var(--sunflower-gold)",
                background: "rgba(255, 186, 73, 0.2)",
                padding: "4px 10px",
                borderRadius: "6px",
                border: "1px solid rgba(255, 186, 73, 0.4)",
                fontWeight: "700",
                letterSpacing: "0.5px"
              }}>
                YOU
              </span>
            )}
          </div>
        </div>
      </td>
      <td style={{ 
        padding: "18px", 
        color: "#e8e8e8",
        fontSize: "15px",
        fontFamily: "monospace"
      }}>
        {user.rollNumber}
      </td>
      <td style={{ 
        padding: "18px", 
        color: "#e8e8e8",
        fontSize: "15px"
      }}>
        {user.collegeName}
      </td>
      <td style={{ 
        padding: "18px", 
        textAlign: "right",
        color: "var(--sunflower-gold)",
        fontSize: "22px",
        fontWeight: "700",
        fontFamily: "monospace",
        borderRadius: "0 8px 8px 0",
        textShadow: "0 0 12px rgba(255, 186, 73, 0.5)"
      }}>
        {user.totalScore}
      </td>
    </tr>
  );
}

export default function Leaderboard() {
  const { data: session } = useSession();
  const router = useRouter();
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    if (!session) {
      router.push("/auth/signin");
      return;
    }

    fetch("/api/leaderboard")
      .then(res => res.json())
      .then(data => setLeaderboard(data));
  }, [session, router]);

  if (!session) return null;

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      {/* Gamey atmospheric background elements */}
      <div style={{
        position: "fixed",
        top: "10%",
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
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "36px" }}>
          <NavButton href="/modules" color="#ffba49" icon="←">
            BACK TO HQ
          </NavButton>
          <NavButton color="#ef5b5b" icon="🚪" onClick={() => signOut({ callbackUrl: "/auth/signin" })}>
            LOGOUT
          </NavButton>
        </div>

        <div style={{
          background: "rgba(35, 0, 30, 0.85)",
          borderRadius: "18px",
          padding: "44px",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.6), 0 0 60px rgba(255, 186, 73, 0.15), inset 0 2px 0 rgba(255, 186, 73, 0.1)",
          border: "3px solid rgba(255, 186, 73, 0.4)",
          backdropFilter: "blur(25px)"
        }}>
          <h1 style={{ 
            color: "#ffffff", 
            marginBottom: "36px", 
            textAlign: "center",
            fontSize: "36px",
            fontWeight: "700",
            letterSpacing: "1px",
            textShadow: "0 0 25px rgba(255, 186, 73, 0.5), 0 2px 4px rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px"
          }}>
            <span style={{ fontSize: "48px" }}>🏆</span>
            GLOBAL LEADERBOARD
          </h1>

          {leaderboard.length > 0 ? (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0 8px" }}>
                <thead>
                  <tr>
                    <th style={{ 
                      padding: "16px", 
                      textAlign: "left", 
                      color: "var(--sunflower-gold)",
                      fontSize: "13px",
                      fontWeight: "700",
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                      textShadow: "0 0 10px rgba(255, 186, 73, 0.5)"
                    }}>
                      Rank
                    </th>
                    <th style={{ 
                      padding: "16px", 
                      textAlign: "left", 
                      color: "var(--sunflower-gold)",
                      fontSize: "13px",
                      fontWeight: "700",
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                      textShadow: "0 0 10px rgba(255, 186, 73, 0.5)"
                    }}>
                      Player
                    </th>
                    <th style={{ 
                      padding: "16px", 
                      textAlign: "left", 
                      color: "var(--sunflower-gold)",
                      fontSize: "13px",
                      fontWeight: "700",
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                      textShadow: "0 0 10px rgba(255, 186, 73, 0.5)"
                    }}>
                      Roll Number
                    </th>
                    <th style={{ 
                      padding: "16px", 
                      textAlign: "left", 
                      color: "var(--sunflower-gold)",
                      fontSize: "13px",
                      fontWeight: "700",
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                      textShadow: "0 0 10px rgba(255, 186, 73, 0.5)"
                    }}>
                      College
                    </th>
                    <th style={{ 
                      padding: "16px", 
                      textAlign: "right", 
                      color: "var(--sunflower-gold)",
                      fontSize: "13px",
                      fontWeight: "700",
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                      textShadow: "0 0 10px rgba(255, 186, 73, 0.5)"
                    }}>
                      Score
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((user, index) => (
                    <LeaderboardRow
                      key={user._id}
                      user={user}
                      index={index}
                      isCurrentUser={session.user.email === user.email}
                      onClick={() => router.push(`/profile/${user._id}`)}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={{ 
              color: "#e8e8e8", 
              textAlign: "center", 
              padding: "60px 40px",
              background: "rgba(35, 0, 30, 0.6)",
              borderRadius: "12px",
              border: "2px dashed rgba(255, 186, 73, 0.3)"
            }}>
              <div style={{ fontSize: "64px", marginBottom: "20px" }}>🏆</div>
              <p style={{ fontSize: "18px", marginBottom: "8px", color: "#ffffff", fontWeight: "700" }}>
                No scores yet
              </p>
              <p style={{ fontSize: "14px", color: "var(--cool-steel)" }}>
                Be the first to complete a quiz!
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
