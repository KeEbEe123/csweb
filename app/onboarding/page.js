"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function Onboarding() {
  const { data: session, update } = useSession();
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    rollNumber: "",
    collegeName: ""
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!session) {
      router.push("/auth/signin");
    } else if (session.user.onboardingCompleted) {
      router.push("/modules");
    }
  }, [session, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    if (res.ok) {
      await update();
      router.push("/modules");
    }
    setLoading(false);
  };

  if (!session) return null;

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      padding: "20px"
    }}>
      <div className="card" style={{ maxWidth: "500px", width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div style={{ fontSize: "48px", marginBottom: "15px" }}>⚡</div>
          <h1 style={{ marginBottom: "10px", color: "#4cc9f0" }}>
            INITIALIZE PROFILE
          </h1>
          <p style={{ color: "#a0a0a0", fontSize: "14px" }}>
            &gt; Complete security clearance verification
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label style={{ display: "block", marginBottom: "8px", color: "#4cc9f0", fontWeight: "600", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Full Name
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter your full name"
          />

          <label style={{ display: "block", marginBottom: "8px", color: "#4cc9f0", fontWeight: "600", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Roll Number
          </label>
          <input
            type="text"
            required
            value={formData.rollNumber}
            onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
            placeholder="Enter your roll number"
          />

          <label style={{ display: "block", marginBottom: "8px", color: "#4cc9f0", fontWeight: "600", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            College Name
          </label>
          <input
            type="text"
            required
            value={formData.collegeName}
            onChange={(e) => setFormData({ ...formData, collegeName: e.target.value })}
            placeholder="Enter your college name"
          />

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: "100%", marginTop: "10px" }}
            disabled={loading}
          >
            {loading ? "PROCESSING..." : "CONTINUE →"}
          </button>
        </form>
      </div>
    </div>
  );
}
