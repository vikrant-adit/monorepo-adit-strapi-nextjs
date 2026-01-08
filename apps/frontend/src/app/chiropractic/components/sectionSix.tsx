import React from "react";

const ReadyToSimplifyCTA: React.FC = () => {
  return (
    <section
      style={{
        padding: "70px 20px 90px",
        textAlign: "center",
        background: "#ffffff",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      }}
    >
      <h2
        style={{
          fontSize: "32px",
          fontWeight: 800,
          color: "#021c39",
          marginBottom: "16px",
        }}
      >
        Ready to Simplify and Grow Your Practice?
      </h2>

      <p
        style={{
          maxWidth: "800px",
          margin: "0 auto 32px",
          fontSize: "15px",
          lineHeight: 1.7,
          color: "#223656",
        }}
      >
        Adit gives you all the tools you need to streamline operations, reduce
        costs, and keep patients engaged, all in one easy-to-use, affordable
        platform.{" "}
        <span style={{ fontWeight: 700 }}>
          Spend less time on busy work and more time delivering great
          chiropractic care.
        </span>
      </p>

      <button
        type="button"
        style={{
          padding: "14px 40px",
          borderRadius: "999px",
          border: "none",
          background: "#ff962f",
          color: "#ffffff",
          fontWeight: 700,
          fontSize: "15px",
          cursor: "pointer",
          boxShadow: "0 10px 22px rgba(0,0,0,0.15)",
        }}
      >
        Get Started Now
      </button>
    </section>
  );
};

export default ReadyToSimplifyCTA;
