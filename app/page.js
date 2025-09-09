"use client";
import React, { useState } from "react";

export default function App() {
  const [interests, setInterests] = useState("");
  const [goal, setGoal] = useState("");
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState(null);

  async function getCareerAdvice(e) {
    e.preventDefault();
    setLoading(true);
    setAdvice(null);

    try {
      const res = await fetch("/api/career-advice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          interests,
          goals: goal,
        }),
      });

      const data = await res.json();
      setAdvice(data.advice); // ✅ use "advice" (not data.data)
    } catch (err) {
      console.error(err);
      setAdvice("⚠️ Failed to fetch advice. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f9fafb",
        padding: "1.5rem",
      }}
    >
      <h1
        style={{
          fontSize: "1.5rem",
          fontWeight: "bold",
          marginBottom: "1rem",
          textAlign: "center",
        }}
      >
        SkillBridge – AI Career Helper
      </h1>

      <form
        onSubmit={getCareerAdvice}
        style={{
          background: "#fff",
          padding: "1rem",
          borderRadius: "1rem",
          maxWidth: "400px",
          margin: "0 auto",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <label
          style={{
            display: "block",
            marginBottom: ".5rem",
            fontWeight: "500",
          }}
        >
          Your Interests
        </label>
        <input
          type="text"
          value={interests}
          onChange={(e) => setInterests(e.target.value)}
          style={{
            width: "100%",
            padding: ".5rem",
            marginBottom: "1rem",
            border: "1px solid #ddd",
            borderRadius: ".5rem",
          }}
          placeholder="e.g. Web Dev, AI, Data"
        />

        <label
          style={{
            display: "block",
            marginBottom: ".5rem",
            fontWeight: "500",
          }}
        >
          Your Goal
        </label>
        <input
          type="text"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          style={{
            width: "100%",
            padding: ".5rem",
            marginBottom: "1rem",
            border: "1px solid #ddd",
            borderRadius: ".5rem",
          }}
          placeholder="e.g. Get an SDE Internship"
        />

        <button
          type="submit"
          style={{
            background: "#2563eb",
            color: "#fff",
            padding: ".75rem",
            borderRadius: ".75rem",
            width: "100%",
            fontWeight: "600",
            border: "none",
          }}
        >
          {loading ? "Thinking..." : "Get AI Advice"}
        </button>
      </form>

      {advice && (
        <div
          style={{
            marginTop: "1.5rem",
            background: "#fff",
            padding: "1rem",
            borderRadius: "1rem",
            maxWidth: "400px",
            margin: "1.5rem auto 0",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ fontWeight: "bold", marginBottom: ".5rem" }}>
            AI Advice
          </h2>
          <p style={{ fontSize: ".95rem", whiteSpace: "pre-wrap" }}>
            {advice}
          </p>
        </div>
      )}
    </div>
  );
}
