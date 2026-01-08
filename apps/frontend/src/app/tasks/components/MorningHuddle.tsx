import React from "react";
// replace with your path

const ChiroHero = () => {
  return (
    <section
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "60px 80px",
        background: "#ffffff",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Left image card */}
      <div
        style={{
          flex: "0 0 45%",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            borderRadius: "32px",
            border: "2px solid #cbeef3",
            padding: "12px",
            boxShadow: "0 18px 40px rgba(0,0,0,0.08)",
          }}
        >
          <img
            src="http://localhost:1337/uploads/orthodontic_exellence_d0a89bb60b.png"
            alt="Chiropractor treating patient"
            style={{
              display: "block",
              width: "100%",
              maxWidth: "520px",
              borderRadius: "26px",
              objectFit: "cover",
            }}
          />
        </div>
      </div>

      {/* Right text block */}
      <div style={{ flex: "0 0 50%", color: "#021c39" }}>
        <h1
          style={{
            fontSize: "40px",
            lineHeight: 1.2,
            fontWeight: 800,
            marginBottom: "18px",
          }}
        >
          The Smarter Way to Grow Your 
          <br />
         Orthodontic Practice

        </h1>

        <p
          style={{
            fontSize: "17px",
            lineHeight: 1.7,
            color: "#1b2b3f",
            maxWidth: "540px",
          }}
        >
          Adit empowers orthodontists by consolidating all your essential tools into one intelligent platform. From patient communication and scheduling, payments, practice reviews, to detailed analytics and more. Adit’s smart automations and integrations help you grow your practice seamlessly and at a fraction of the cost of other platforms.
        </p>
      </div>
    </section>
  );
};

export default ChiroHero;
