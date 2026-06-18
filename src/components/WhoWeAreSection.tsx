"use client";
import { useEffect, useRef } from "react";

export default function WhoWeAreSection() {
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
      data-section-id="who-we-are"
      style={{
        width: "100%",
        minHeight: "900px",
        backgroundColor: "#262626",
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
              color: "#fffffb",
              textTransform: "uppercase",
            }}
          >
            {"WE PROVIDE STRATEGY-FOCUSED AND VISUALLY ENGAGING SOLUTIONS, "}
          </span>
          <span
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(28px, 3.5vw, 52px)",
              color: "#fffffb",
              textTransform: "uppercase",
            }}
          >
            {"TAILORED TO YOUR AUDIENCE, YOUR VISION, AND YOUR LEGACY."}
          </span>
        </p>
        <p
          style={{
            fontFamily: "Montserrat, sans-serif",
            fontWeight: 600,
            fontSize: "18px",
            color: "#fffffb",
            textAlign: "right",
            marginTop: "48px",
            marginBottom: 0,
          }}
        >
          We are here to turn your visions into reality.
        </p>
      </div>
    </div>
  );
}
