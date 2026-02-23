"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";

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
    <div className="container" style={{ paddingTop: "40px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
        <Link href="/modules">
          <button className="btn" style={{ background: "white", color: "#667eea" }}>
            ← Back to Modules
          </button>
        </Link>
        <button 
          onClick={() => signOut({ callbackUrl: "/auth/signin" })}
          className="btn"
          style={{ background: "#f44336", color: "white" }}
        >
          Sign Out
        </button>
      </div>

      <div className="card">
        <h1 style={{ color: "#333", marginBottom: "30px", textAlign: "center" }}>
          🏆 Global Leaderboard
        </h1>

        {leaderboard.length > 0 ? (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #e0e0e0" }}>
                  <th style={{ padding: "15px", textAlign: "left", color: "#666" }}>Rank</th>
                  <th style={{ padding: "15px", textAlign: "left", color: "#666" }}>Name</th>
                  <th style={{ padding: "15px", textAlign: "left", color: "#666" }}>Roll Number</th>
                  <th style={{ padding: "15px", textAlign: "left", color: "#666" }}>College</th>
                  <th style={{ padding: "15px", textAlign: "right", color: "#666" }}>Score</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((user, index) => (
                  <tr 
                    key={user._id}
                    style={{ 
                      borderBottom: "1px solid #f0f0f0",
                      background: session.user.email === user.email ? "#f8f9ff" : "transparent",
                      cursor: "pointer"
                    }}
                    onClick={() => router.push(`/profile/${user._id}`)}
                  >
                    <td style={{ padding: "15px" }}>
                      <span style={{ 
                        fontSize: "20px",
                        fontWeight: "700",
                        color: index === 0 ? "#FFD700" : index === 1 ? "#C0C0C0" : index === 2 ? "#CD7F32" : "#333"
                      }}>
                        {index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`}
                      </span>
                    </td>
                    <td style={{ padding: "15px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        {user.image && (
                          <img 
                            src={user.image} 
                            alt={user.name}
                            referrerPolicy="no-referrer"
                            style={{ width: "32px", height: "32px", borderRadius: "50%", objectFit: "cover" }}
                          />
                        )}
                        <div>
                          <span style={{ color: "#333", fontWeight: "600" }}>
                            {user.name}
                          </span>
                          {session.user.email === user.email && (
                            <span style={{ 
                              marginLeft: "10px", 
                              fontSize: "12px", 
                              color: "#667eea",
                              background: "#e8ebff",
                              padding: "2px 8px",
                              borderRadius: "4px"
                            }}>
                              You
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "15px", color: "#666" }}>{user.rollNumber}</td>
                    <td style={{ padding: "15px", color: "#666" }}>{user.collegeName}</td>
                    <td style={{ 
                      padding: "15px", 
                      textAlign: "right",
                      color: "#667eea",
                      fontSize: "18px",
                      fontWeight: "700"
                    }}>
                      {user.totalScore}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ color: "#666", textAlign: "center", padding: "40px" }}>
            No scores yet. Be the first to complete a quiz!
          </p>
        )}
      </div>
    </div>
  );
}
