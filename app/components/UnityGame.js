"use client";

const UnityGame = () => {
  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <iframe
        src="/unity/index.html"
        title="Unity WebGL Game"
        style={{
          width: "100%",
          height: "100%",
          border: "none",
        }}
      />
    </div>
  );
};

export default UnityGame;
