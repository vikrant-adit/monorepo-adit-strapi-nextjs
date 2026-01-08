"use client";
import React, { useState } from "react";

// Replace these with your actual image imports / URLs


type DoctorId = "grant" | "ben" | "yvette";

type Testimonial = {
  id: DoctorId;
  name: string;
  title: string;
  website: string;
  quote: string;
  videoImage: string;
  avatar: string;
  badgeText: string;
};

const testimonials: Testimonial[] = [
  {
    id: "grant",
    name: "Dr. Grant Smith",
    title: "Prairie Village Dentist",
    website: "prairievillagedentist.com",
    quote:
      "Adit offers so many services, all under one roof, all managed with one interface. The second that I saw that it would replace two, three, even four of our existing systems, and put them all together, I was hooked. Now, the notion that it is as inexpensive as it is, was a slam dunk!",
    videoImage: 'http://localhost:1337/uploads/dr_grant_smith_testimonial_thumbnail_0af11c162c.jpg',
    avatar: 'http://localhost:1337/uploads/dr_grant_smith_testimonial_thumbnail_0af11c162c.jpg',
    badgeText: "Dr. Grant Smith",
  },
  {
    id: "ben",
    name: "Dr. Ben Donn",
    title: "Word Of Mouth Dentistry",
    website: "wordofmouthdent.com",
    quote:
      "If you want an answer to all of your practice management woes, Adit is a one‑stop‑shop! You do not have to have multiple applications. Now, Adit has taken care of all the legwork, all the headaches that deal with patient management, patient communication, accounts receivable, you name it. Adit has the expertise and resources you need to help you get your practice to that next level.",
    videoImage: "http://localhost:1337/uploads/dr_ben_donn_testimonial_thumbnail_2f92ac7963.jpg",
    avatar: 'http://localhost:1337/uploads/dr_ben_donn_testimonial_thumbnail_2f92ac7963.jpg',
    badgeText: "Dr. Ben Donn",
  },
  {
    id: "yvette",
    name: "Yvette Medellin",
    title: "Dental Practice Administrator",
    website: "dentalmanagers.com",
    quote:
      "Previously we were with Weave and I have to say I loved Weave. A lot of companies came along and tried to get me to switch. I said no continually until Adit popped out. The biggest thing for me was looking for cost savings. After COVID, coming back from that, every penny counts.",
    videoImage: "http://localhost:1337/uploads/yvette_medellin_testimonial_thumbnail_429b58d5fc.jpg",
    avatar: "http://localhost:1337/uploads/yvette_medellin_testimonial_thumbnail_429b58d5fc.jpg",
    badgeText: "Yvette Medellin",
  },
];

const DoctorTestimonials: React.FC = () => {
  const [activeId, setActiveId] = useState<DoctorId>("grant");

  const active = testimonials.find((t) => t.id === activeId);
  if (!active) return null;

  return (
    <section
      style={{
        padding: "80px 60px 100px",
        background: "#e9f9ff",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "48px",
        }}
      >
        {/* Left text */}
        <div style={{ flex: "0 0 48%" }}>
          <h2
            style={{
              fontSize: "34px",
              fontWeight: 800,
              color: "#021c39",
              marginBottom: "18px",
            }}
          >
            What our doctor have to say
          </h2>

          <div style={{ position: "relative", paddingLeft: "38px" }}>
            <span
              style={{
                position: "absolute",
                left: 0,
                top: 4,
                fontSize: "40px",
                color: "#7dd5f5",
                lineHeight: 1,
              }}
            >
              &ldquo;
            </span>
            <p
              style={{
                fontSize: "15px",
                lineHeight: 1.8,
                color: "#233855",
              }}
            >
              {active.quote}
            </p>
          </div>
        </div>

        {/* Right video card */}
        <div style={{ flex: "0 0 42%", textAlign: "center" }}>
          <div
            style={{
              borderRadius: "30px",
              border: "3px solid #b7ebff",
              padding: "10px",
              background: "#ffffff",
              boxShadow: "0 16px 35px rgba(0,0,0,0.08)",
            }}
          >
            <div
              style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: "22px",
              }}
            >
              <img
                src={active.videoImage}
                alt={active.name}
                style={{
                  width: "100%",
                  display: "block",
                  height: "260px",
                  objectFit: "cover",
                }}
              />

              {/* name badge */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  bottom: "18px",
                  background: "#ff9e2b",
                  color: "#ffffff",
                  padding: "10px 18px",
                  fontWeight: 700,
                  fontSize: "14px",
                  borderTopRightRadius: "14px",
                  borderBottomRightRadius: "14px",
                }}
              >
                {active.badgeText}
              </div>

              {/* play button */}
              <button
                type="button"
                style={{
                  position: "absolute",
                  right: "22px",
                  bottom: "22px",
                  width: "58px",
                  height: "58px",
                  borderRadius: "50%",
                  border: "none",
                  background: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.18)",
                  cursor: "pointer",
                }}
              >
                <span
                  style={{
                    marginLeft: "3px",
                    width: 0,
                    height: 0,
                    borderTop: "10px solid transparent",
                    borderBottom: "10px solid transparent",
                    borderLeft: "16px solid #ff7a2f",
                  }}
                />
              </button>
            </div>
          </div>

          {/* name + website */}
          <div style={{ marginTop: "18px" }}>
            <div
              style={{
                fontSize: "20px",
                fontWeight: 800,
                color: "#021c39",
                marginBottom: "4px",
              }}
            >
              {active.name}
            </div>
            <a
              href={`https://${active.website}`}
              style={{
                fontSize: "14px",
                color: "#00a0e3",
                textDecoration: "none",
              }}
            >
              {active.website}
            </a>
          </div>
        </div>
      </div>

      {/* bottom avatars */}
      <div
        style={{
          marginTop: "60px",
          padding: "26px 40px 30px",
          borderRadius: "40px",
          background:
            "linear-gradient(90deg, rgba(224,246,255,0.95), rgba(235,250,255,0.95))",
          display: "flex",
          justifyContent: "center",
          gap: "70px",
        }}
      >
        {testimonials.map((t) => {
          const isActive = t.id === activeId;
          return (
            <button
              key={t.id}
              onClick={() => setActiveId(t.id)}
              type="button"
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
                textAlign: "center",
                opacity: isActive ? 1 : 0.6,
                transform: isActive ? "translateY(-4px)" : "none",
                transition: "all 0.2s ease",
              }}
            >
              <div
                style={{
                  width: "90px",
                  height: "90px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  margin: "0 auto 10px",
                  border: isActive ? "4px solid #00b5e9" : "3px solid #d7f4ff",
                  boxShadow: isActive
                    ? "0 12px 25px rgba(0,0,0,0.18)"
                    : "0 6px 14px rgba(0,0,0,0.1)",
                }}
              >
                <img
                  src={t.avatar}
                  alt={t.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#021c39",
                  marginBottom: "3px",
                }}
              >
                {t.name}
              </div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#00a0e3",
                }}
              >
                {t.title}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default DoctorTestimonials;
