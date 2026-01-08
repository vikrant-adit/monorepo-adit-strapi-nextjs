import Link from "next/link";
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
      Want to Straighten Out Your Operations and
Grow Your Orthodontic Practice?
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
       Adit gives you all the tools you need to streamline operations, reduce costs, and keep patients engaged, all in one easy-to-use, affordable platform. Spend less time on busy work and more time delivering great patient experiences.
      </p>
        <Link href="/schedule-a-demo"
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
       Schedule A Demo
      
      </Link>
     
    </section>
  );
};

export default ReadyToSimplifyCTA;
