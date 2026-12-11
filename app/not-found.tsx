import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap" style={{ minHeight: "80svh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <h1 className="display" style={{ fontWeight: 500, fontSize: "clamp(44px, 8vw, 120px)", margin: 0 }}>Nothing built here</h1>
      <p style={{ fontSize: 20, color: "var(--muted)", margin: "20px 0 28px", maxWidth: "28em" }}>This page doesn&rsquo;t exist, or I haven&rsquo;t built it yet.</p>
      <Link href="/" className="pill-solid" style={{ alignSelf: "flex-start" }}>← Back home</Link>
    </section>
  );
}
