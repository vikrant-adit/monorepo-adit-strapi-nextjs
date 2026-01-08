"use client"
const sectionTwo = () => {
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
            src="http://localhost:1337/uploads/chiropractic_care_requires_adjustments_running_your_practice_should_not_newone_135109d5a8.png"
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
          Chiropractic Care Requires<br />
          Adjustments – Running Your<br />
          Practice Shouldn’t!
        </h1>

        <p
          style={{
            fontSize: "17px",
            lineHeight: 1.7,
            color: "#1b2b3f",
            maxWidth: "540px",
          }}
        >
          Adit streamlines your practice by bringing all your workflows under
          one platform – from patient communication and scheduling, payments,
          practice reviews, to detailed analytics and more. Adit’s smart
          automations and integrations help you grow your practice seamlessly
          and at a fraction of the cost of other platforms.
        </p>
      </div>
    </section>
  );
};

export default sectionTwo;
