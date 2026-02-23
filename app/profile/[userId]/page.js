"use client";

import { useSession } from "next-auth/react";
import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function UserProfile() {
  const { data: session } = useSession();
  const router = useRouter();
  const params = useParams();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session) {
      router.push("/auth/signin");
      return;
    }

    fetch(`/api/profile/${params.userId}`)
      .then(res => {
        if (!res.ok) throw new Error('User not found');
        return res.json();
      })
      .then(data => {
        setUserData(data);
        setLoading(false);
      })
      .catch(() => {
        router.push("/leaderboard");
      });
  }, [session, router, params.userId]);

  if (!session || loading) {
    return (
      <div className="container" style={{ paddingTop: "40px", color: "white", textAlign: "center" }}>
        Loading...
      </div>
    );
  }

  if (!userData) return null;

  return (
    <div className="container" style={{ paddingTop: "40px" }}>
      <Link href="/leaderboard">
        <button className="btn" style={{ marginBottom: "20px", background: "white", color: "#667eea" }}>
          ← Back to Leaderboard
        </button>
      </Link>

      <div className="card">
        <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "30px" }}>
          {userData.image && (
            <img 
              src={userData.image} 
              alt="Profile" 
              referrerPolicy="no-referrer"
              style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover" }}
            />
          )}
          <div>
            <h1 style={{ color: "#333", marginBottom: "5px" }}>{userData.name}</h1>
            <p style={{ color: "#666" }}>{userData.rollNumber}</p>
          </div>
        </div>

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "15px",
          marginBottom: "30px"
        }}>
          <div style={{ padding: "15px", background: "#f8f9ff", borderRadius: "8px" }}>
            <div style={{ color: "#666", fontSize: "14px" }}>Roll Number</div>
            <div style={{ color: "#333", fontSize: "18px", fontWeight: "600" }}>{userData.rollNumber}</div>
          </div>
          <div style={{ padding: "15px", background: "#f8f9ff", borderRadius: "8px" }}>
            <div style={{ color: "#666", fontSize: "14px" }}>College</div>
            <div style={{ color: "#333", fontSize: "18px", fontWeight: "600" }}>{userData.collegeName}</div>
          </div>
          <div style={{ padding: "15px", background: "#f8f9ff", borderRadius: "8px" }}>
            <div style={{ color: "#666", fontSize: "14px" }}>Total Score</div>
            <div style={{ color: "#667eea", fontSize: "24px", fontWeight: "700" }}>{userData.totalScore}</div>
          </div>
        </div>

        <h2 style={{ color: "#333", marginBottom: "20px" }}>Quiz History</h2>
        
        {userData.quizHistory && userData.quizHistory.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {userData.quizHistory.slice().reverse().map((quiz, index) => (
              <div 
                key={index}
                style={{
                  padding: "15px",
                  border: "1px solid #e0e0e0",
                  borderRadius: "8px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}
              >
                <div>
                  <div style={{ color: "#333", fontWeight: "600", marginBottom: "5px" }}>
                    {quiz.moduleName}
                  </div>
                  <div style={{ color: "#666", fontSize: "14px" }}>
                    {new Date(quiz.completedAt).toLocaleDateString()} at {new Date(quiz.completedAt).toLocaleTimeString()}
                  </div>
                </div>
                <div style={{ 
                  color: quiz.score === quiz.totalQuestions ? "#4caf50" : quiz.score >= quiz.totalQuestions / 2 ? "#667eea" : "#f44336",
                  fontSize: "20px",
                  fontWeight: "700"
                }}>
                  {quiz.score}/{quiz.totalQuestions}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: "#666", textAlign: "center", padding: "40px" }}>
            No quizzes completed yet.
          </p>
        )}
      </div>
    </div>
  );
}
