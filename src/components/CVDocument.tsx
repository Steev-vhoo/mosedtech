import type { BuiltCV, TemplateId } from "@/lib/types";

// Inline styles so the same markup prints cleanly and exports to Word.

const ORANGE = "#F07B1F";

function Section({ title, accent, children }: { title: string; accent: string; children: React.ReactNode }) {
  return (
    <section style={{ marginTop: 14 }}>
      <h2 style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: accent, borderBottom: `1px solid ${accent}`, paddingBottom: 3, margin: "0 0 6px" }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Body({ cv, accent, educationFirst }: { cv: BuiltCV; accent: string; educationFirst?: boolean }) {
  const experience = cv.experience.length > 0 && (
    <Section title="Experience" accent={accent}>
      {cv.experience.map((e, i) => (
        <div key={i} style={{ marginBottom: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
            <strong>
              {e.role}
              {e.organisation ? `, ${e.organisation}` : ""}
            </strong>
            <span style={{ color: "#5C5C5C" }}>{e.dates}</span>
          </div>
          {e.location && <div style={{ color: "#5C5C5C", fontSize: 12 }}>{e.location}</div>}
          <ul style={{ margin: "4px 0 0", paddingLeft: 18 }}>
            {e.bullets.map((b, j) => (
              <li key={j} style={{ marginBottom: 2 }}>{b}</li>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  );
  const education = cv.education.length > 0 && (
    <Section title="Education" accent={accent}>
      {cv.education.map((e, i) => (
        <div key={i} style={{ marginBottom: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
            <strong>{e.qualification}</strong>
            <span style={{ color: "#5C5C5C" }}>{e.dates}</span>
          </div>
          <div>{e.institution}</div>
          {e.details && <div style={{ color: "#5C5C5C", fontSize: 12 }}>{e.details}</div>}
        </div>
      ))}
    </Section>
  );
  return (
    <>
      {cv.summary && (
        <Section title="Profile" accent={accent}>
          <p style={{ margin: 0 }}>{cv.summary}</p>
        </Section>
      )}
      {educationFirst ? education : experience}
      {educationFirst ? experience : education}
      {cv.skills.length > 0 && (
        <Section title="Skills" accent={accent}>
          <p style={{ margin: 0 }}>{cv.skills.join(" · ")}</p>
        </Section>
      )}
      {cv.extras.map((x) => (
        <Section key={x.heading} title={x.heading} accent={accent}>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            {x.items.map((it, i) => (
              <li key={i}>{it}</li>
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
}

export function CVDocument({ cv, template }: { cv: BuiltCV; template: TemplateId }) {
  const contact = [cv.contact.phone, cv.contact.email, cv.contact.location, cv.contact.linkedin].filter(Boolean).join("  |  ");
  const base: React.CSSProperties = { fontFamily: "Arial, Helvetica, sans-serif", fontSize: 13, lineHeight: 1.45, color: "#141414", background: "#fff" };

  if (template === "modern") {
    return (
      <div id="cv-document" style={{ ...base, display: "flex" }}>
        <div style={{ width: 8, background: ORANGE, flexShrink: 0 }} />
        <div style={{ padding: "20px 24px", flex: 1 }}>
          <h1 style={{ fontSize: 26, margin: 0 }}>{cv.fullName}</h1>
          <div style={{ color: "#A84A00", fontWeight: 700 }}>{cv.headline}</div>
          <div style={{ color: "#5C5C5C", fontSize: 12, marginTop: 4 }}>{contact}</div>
          <Body cv={cv} accent="#A84A00" />
        </div>
      </div>
    );
  }

  if (template === "graduate") {
    return (
      <div id="cv-document" style={{ ...base, padding: "20px 24px" }}>
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: 24, margin: 0 }}>{cv.fullName}</h1>
          <div style={{ color: "#A84A00", fontWeight: 700 }}>{cv.headline}</div>
          <div style={{ color: "#5C5C5C", fontSize: 12, marginTop: 4 }}>{contact}</div>
        </div>
        <Body cv={cv} accent="#141414" educationFirst />
      </div>
    );
  }

  return (
    <div id="cv-document" style={{ ...base, padding: "20px 24px" }}>
      <h1 style={{ fontSize: 24, margin: 0 }}>{cv.fullName}</h1>
      <div style={{ fontWeight: 700 }}>{cv.headline}</div>
      <div style={{ color: "#5C5C5C", fontSize: 12, marginTop: 4 }}>{contact}</div>
      <Body cv={cv} accent="#141414" />
    </div>
  );
}

// Word opens HTML saved as .doc, which keeps the prototype free of a docx library.
export function downloadAsWord(elementId: string, filename: string) {
  const el = document.getElementById(elementId);
  if (!el) return;
  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"></head><body>${el.outerHTML}</body></html>`;
  const blob = new Blob(["﻿", html], { type: "application/msword" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}
