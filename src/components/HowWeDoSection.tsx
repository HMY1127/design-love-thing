"use client";
import { useEffect, useRef } from "react";

export default function HowWeDoSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      data-section-id="how-we-do"
      style={{
        width: "100%",
        minHeight: "900px",
        backgroundColor: "#ffffff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        padding: "80px 80px",
        boxSizing: "border-box",
      }}
    >
      <div
        ref={ref}
        style={{
          opacity: 0,
          transform: "translateY(32px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
          maxWidth: "100%",
        }}
      >
        <p style={{ margin: 0, textAlign: "center" }}>
          <span
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontWeight: 300,
              fontSize: "clamp(28px, 3.5vw, 52px)",
              color: "#000000",
              textTransform: "uppercase",
            }}
          >
            {"WE BLEND STRATEGY, CREATIVITY, AND INNOVATION "}
          </span>
          <span
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(28px, 3.5vw, 52px)",
              color: "#000000",
              textTransform: "uppercase",
            }}
          >
            {"TO POSITION YOUR BRAND AT THE FOREFRONT OF YOUR INDUSTRY"}
          </span>
        </p>
        <p
          style={{
            fontFamily: "Montserrat, sans-serif",
            fontWeight: 600,
            fontSize: "18px",
            color: "#000000",
            textAlign: "right",
            marginTop: "48px",
            marginBottom: 0,
          }}
        >
          Been delivering exceptional branding, memorable content, compelling
          storytelling, high conversion, and transformative growth. Elevating
          brands since 2020.
        </p>
      </div>
    </div>
  );
}
