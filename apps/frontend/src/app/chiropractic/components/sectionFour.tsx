import React from "react";

const WhyAditSection = () => {
  return (
    <section
      style={{
        padding: "80px 60px 100px",
        textAlign: "center",
        background: "#ffffff",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Heading */}
      <h2
        style={{
          fontSize: "36px",
          fontWeight: 800,
          color: "#021c39",
          marginBottom: "16px",
        }}
      >
        What Makes Adit the Right Choice?
      </h2>

      {/* Subheading */}
      <p
        style={{
          maxWidth: "720px",
          margin: "0 auto 40px",
          fontSize: "16px",
          lineHeight: 1.7,
          color: "#223656",
        }}
      >
        Your chiropractic software should make life easier – not more complicated
        or expensive. Adit is designed to streamline operations, reduce costs,
        and keep your practice running smoothly, all while helping you deliver
        an exceptional patient experience.
      </p>

      {/* Cards wrapper */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "24px",
        }}
      >
        {/* Card 1 */}
        <div
          style={{
            width: "280px",
            background: "#e5f7ff",
            borderRadius: "28px",
            padding: "28px 24px 32px",
            position: "relative",
          }}
        >
          <h3
            style={{
              fontSize: "18px",
              fontWeight: 800,
              color: "#021c39",
              marginBottom: "10px",
            }}
          >
            All-in-one convenience
          </h3>
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.7,
              color: "#263b55",
            }}
          >
            No need for multiple software subscriptions. Adit combines scheduling,
            billing, patient communication, and engagement in one platform.
          </p>
          <div
            style={{
              height: "4px",
              width: "90px",
              borderRadius: "999px",
              background: "#00a8ff",
              position: "absolute",
              left: "24px",
              bottom: "18px",
            }}
          />
        </div>

        {/* Card 2 */}
        <div
          style={{
            width: "280px",
            background: "#fff6d8",
            borderRadius: "28px",
            padding: "28px 24px 32px",
            position: "relative",
          }}
        >
          <h3
            style={{
              fontSize: "18px",
              fontWeight: 800,
              color: "#021c39",
              marginBottom: "10px",
            }}
          >
            Saves time and reduces workload
          </h3>
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.7,
              color: "#263b55",
            }}
          >
            Automate admin tasks and cut down staff workload, so you can focus on
            patient care.
          </p>
          <div
            style={{
              height: "4px",
              width: "90px",
              borderRadius: "999px",
              background: "#ffb400",
              position: "absolute",
              left: "24px",
              bottom: "18px",
            }}
          />
        </div>

        {/* Card 3 */}
        <div
          style={{
            width: "280px",
            background: "#ffe7e7",
            borderRadius: "28px",
            padding: "28px 24px 32px",
            position: "relative",
          }}
        >
          <h3
            style={{
              fontSize: "18px",
              fontWeight: 800,
              color: "#021c39",
              marginBottom: "10px",
            }}
          >
            Lowers cost at greater value
          </h3>
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.7,
              color: "#263b55",
            }}
          >
            Get all the features you need at a better price than other
            chiropractic software, with no hidden fees or costly add‑ons.
          </p>
          <div
            style={{
              height: "4px",
              width: "90px",
              borderRadius: "999px",
              background: "#ff5263",
              position: "absolute",
              left: "24px",
              bottom: "18px",
            }}
          />
        </div>

        {/* Card 4 */}
        <div
          style={{
            width: "280px",
            background: "#ffe9d6",
            borderRadius: "28px",
            padding: "28px 24px 32px",
            position: "relative",
          }}
        >
          <h3
            style={{
              fontSize: "18px",
              fontWeight: 800,
              color: "#021c39",
              marginBottom: "10px",
            }}
          >
            Boosts patient retention and growth
          </h3>
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.7,
              color: "#263b55",
            }}
          >
            Automated reminders, follow‑ups, and easy online booking keep
            patients engaged and your schedule full.
          </p>
          <div
            style={{
              height: "4px",
              width: "90px",
              borderRadius: "999px",
              background: "#ff9a35",
              position: "absolute",
              left: "24px",
              bottom: "18px",
            }}
          />
        </div>

        {/* Card 5 */}
        <div
          style={{
            width: "280px",
            background: "#e0fbff",
            borderRadius: "28px",
            padding: "28px 24px 32px",
            position: "relative",
          }}
        >
          <h3
            style={{
              fontSize: "18px",
              fontWeight: 800,
              color: "#021c39",
              marginBottom: "10px",
            }}
          >
            Accessible anytime, anywhere
          </h3>
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.7,
              color: "#263b55",
            }}
          >
            Cloud‑based access lets you manage your practice on the go, whether
            you are in the office, on mobile, or working remotely.
          </p>
          <div
            style={{
              height: "4px",
              width: "90px",
              borderRadius: "999px",
              background: "#00c2c7",
              position: "absolute",
              left: "24px",
              bottom: "18px",
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default WhyAditSection;
