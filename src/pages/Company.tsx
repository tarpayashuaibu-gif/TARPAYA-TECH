import { Link } from "react-router-dom";
import { useSiteContent } from "../lib/siteContent";
export const companyDefaults = {
  heroEyebrow: "ABOUT TARPAYA TECH",
  heroTitle: "Engineering ideas.",
  heroHighlight: "Building possibilities.",
  heroText: "TARPAYA TECH is an emerging technology and engineering venture driven by curiosity, creativity and the ambition to develop practical solutions to real-world problems. We are interested in the technologies shaping tomorrow — and in making them meaningful for people today.",
  aboutEyebrow: "WHO WE ARE",
  aboutTitle: "A technology venture with a bigger purpose",
  aboutText: "TARPAYA TECH exists around one central belief: technology should not simply be something people consume. It should also be something people understand, create and use to solve problems.\n\nOur interests bring together engineering, electronics, software and emerging technologies. We are building an environment where ideas can be explored, prototypes can be developed, technical knowledge can grow and useful products can take shape.\n\nWe recognise that many communities face challenges that could benefit from locally relevant technological solutions. We want to contribute to addressing those challenges through experimentation, responsible engineering and continuous improvement.\n\nTARPAYA TECH is an evolving venture. Some of our work is at the exploration and development stage, while our wider ambition is to grow into a technology company capable of researching, developing and delivering impactful products.",
  missionEyebrow: "OUR MISSION",
  missionTitle: "Create technology with purpose.",
  missionText: "To explore, develop and promote practical technological solutions through engineering, research, creativity and innovation — with the goal of addressing meaningful problems in our communities and beyond.",
  visionEyebrow: "OUR VISION",
  visionTitle: "Build for the future.",
  visionText: "To grow into a respected African technology company known for engineering excellence, original products and intelligent solutions that make a positive difference in the world.",
  areasEyebrow: "WHAT WE DO",
  areasTitle: "Our areas of exploration",
  areasIntro: "Our work connects different fields of technology. These are the areas guiding our current interests and long-term development.",
  sections: [
    { number: "01", title: "Electronics & Embedded Systems", text: "We explore electronic hardware, microcontrollers, sensors and embedded systems, developing practical solutions for everyday challenges." },
    { number: "02", title: "Robotics & Automation", text: "We explore intelligent machines, autonomous systems, assistive robotics and smart automation." },
    { number: "03", title: "Artificial Intelligence", text: "We explore intelligent software, computer vision, voice interaction and systems that make technology more useful." },
    { number: "04", title: "Internet of Things", text: "We explore connected devices for homes, education, agriculture, industry and practical applications." },
    { number: "05", title: "Technology & Components", text: "We aim to make useful electronics components and development tools easier to access." },
    { number: "06", title: "Research & Product Development", text: "We study technologies, experiment with prototypes and work toward solutions that can grow into useful products." }
  ],
  valuesEyebrow: "WHAT GUIDES US",
  valuesTitle: "Our core values",
  values: [
    { title: "Innovation", text: "We look beyond existing solutions and explore better ways to solve problems." },
    { title: "Practical Impact", text: "We value technology that addresses real needs and improves everyday life." },
    { title: "Learning", text: "We believe continuous learning, experimentation and improvement are essential to progress." },
    { title: "Integrity", text: "We aim to build with honesty, responsibility and respect for the people who use our work." },
    { title: "African Potential", text: "We believe African talent can create technologies that contribute to the world." },
    { title: "Long-term Thinking", text: "We are building with a vision that goes beyond temporary trends and quick results." }
  ],
  approachEyebrow: "OUR APPROACH",
  approachTitle: "From identifying problems to exploring solutions",
  steps: [
    { heading: "01 — Understand", text: "We study real challenges and identify where technology may help." },
    { heading: "02 — Explore", text: "We research ideas, technologies and possible approaches." },
    { heading: "03 — Develop", text: "We experiment, design and work toward practical prototypes." },
    { heading: "04 — Improve", text: "We learn from testing, feedback and continuous refinement." }
  ],
  africaEyebrow: "OUR AFRICAN PERSPECTIVE",
  africaTitle: "Local challenges. Global possibilities.",
  africaText: "Africa has talented people, ambitious young engineers and challenges that deserve thoughtful solutions. We believe the continent should play an active role in creating the technologies that shape its future.\n\nOur ambition is to contribute to that future by encouraging practical engineering, supporting access to technology and developing solutions informed by the needs of the people who will use them. We are starting with learning, experimentation and small steps, while keeping a much larger vision in view.",
  futureEyebrow: "THE FUTURE WE ARE BUILDING",
  futureTitle: "We are not just interested in what technology can do today.",
  futureText: "We are interested in what it can become when creativity meets engineering, when young minds get the opportunity to build, and when innovation is driven by real human needs.",
  founderButton: "Meet our founder",
  projectsButton: "Explore our projects",
  contactButton: "Contact TARPAYA TECH"
};
const card = {
  background: "#111923",
  border: "1px solid #263444",
  borderRadius: "16px",
  padding: "25px"
} as const;
const headingStyle = {
  fontSize: "clamp(28px, 4vw, 42px)",
  margin: "12px 0 20px"
} as const;
function Paragraphs({ text }: { text: string }) {
  return <p style={{ color: "#b5c4d2", lineHeight: 2, fontSize: "16px", maxWidth: "950px", whiteSpace: "pre-line" }}>{text}</p>;
}
export default function Company() {
  const c = useSiteContent("company", companyDefaults);
  return (
    <main style={{ background: "#080d13", color: "#eaf1f8", minHeight: "100vh" }}>
      <section style={{
        padding: "90px 7% 85px",
        background: "radial-gradient(ellipse at 80% 20%, #12304a 0%, #0b1723 38%, #080d13 75%)",
        borderBottom: "1px solid #243343"
      }}>
        <div style={{ maxWidth: "1150px", margin: "auto" }}>
          <p style={{ color: "#54b9ff", letterSpacing: "4px", fontSize: "12px", fontWeight: 800 }}>{c.heroEyebrow}</p>
          <h1 style={{ fontSize: "clamp(42px, 7vw, 76px)", lineHeight: 1.08, maxWidth: "850px", margin: "20px 0", fontWeight: 850 }}>
            {c.heroTitle}<br /><span style={{ color: "#55baff" }}>{c.heroHighlight}</span>
          </h1>
          <p style={{ color: "#b5c4d2", fontSize: "18px", lineHeight: 1.9, maxWidth: "790px" }}>{c.heroText}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "13px", marginTop: "32px" }}>
            <Link to="/projects" style={{ background: "#168bd0", color: "white", padding: "14px 23px", borderRadius: "8px", textDecoration: "none", fontWeight: 700 }}>{c.projectsButton}</Link>
            <Link to="/contact" style={{ border: "1px solid #52677b", color: "#eaf1f8", padding: "14px 23px", borderRadius: "8px", textDecoration: "none", fontWeight: 700 }}>{c.contactButton}</Link>
          </div>
        </div>
      </section>
      <div style={{ maxWidth: "1150px", margin: "auto", padding: "65px 7%" }}>
        <section style={{ marginBottom: "75px" }}>
          <p className="eyebrow">{c.aboutEyebrow}</p>
          <h2 style={headingStyle}>{c.aboutTitle}</h2>
          <Paragraphs text={c.aboutText} />
        </section>
        <section style={{ marginBottom: "75px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
          <div style={{ ...card, borderTop: "3px solid #168bd0" }}>
            <p style={{ color: "#55baff", fontWeight: 800, letterSpacing: "2px", fontSize: "12px" }}>{c.missionEyebrow}</p>
            <h2 style={{ fontSize: "27px" }}>{c.missionTitle}</h2>
            <p style={{ color: "#b5c4d2", lineHeight: 1.9 }}>{c.missionText}</p>
          </div>
          <div style={{ ...card, borderTop: "3px solid #8d73ff" }}>
            <p style={{ color: "#a995ff", fontWeight: 800, letterSpacing: "2px", fontSize: "12px" }}>{c.visionEyebrow}</p>
            <h2 style={{ fontSize: "27px" }}>{c.visionTitle}</h2>
            <p style={{ color: "#b5c4d2", lineHeight: 1.9 }}>{c.visionText}</p>
          </div>
        </section>
        <section style={{ marginBottom: "75px" }}>
          <p className="eyebrow">{c.areasEyebrow}</p>
          <h2 style={headingStyle}>{c.areasTitle}</h2>
          <p style={{ color: "#aebdcb", lineHeight: 1.8, maxWidth: "760px", marginBottom: "28px" }}>{c.areasIntro}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "17px" }}>
            {(c.sections || []).map((item: any, index: number) => (
              <article key={item.number || index} style={card}>
                <p style={{ color: "#55baff", fontWeight: 800, fontSize: "13px" }}>{item.number}</p>
                <h3 style={{ fontSize: "20px", margin: "10px 0" }}>{item.title}</h3>
                <p style={{ color: "#aebdcb", lineHeight: 1.85, margin: 0 }}>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section style={{ marginBottom: "75px" }}>
          <p className="eyebrow">{c.valuesEyebrow}</p>
          <h2 style={headingStyle}>{c.valuesTitle}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "17px" }}>
            {(c.values || []).map((item: any, index: number) => (
              <div key={item.title || index} style={{ padding: "19px 0", borderBottom: "1px solid #293847" }}>
                <h3 style={{ color: "#eaf1f8", fontSize: "19px" }}>{item.title}</h3>
                <p style={{ color: "#aebdcb", lineHeight: 1.8 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </section>
        <section style={{ ...card, padding: "clamp(25px, 5vw, 48px)", marginBottom: "75px" }}>
          <p className="eyebrow">{c.approachEyebrow}</p>
          <h2 style={headingStyle}>{c.approachTitle}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "25px" }}>
            {(c.steps || []).map((item: any, index: number) => (
              <div key={item.heading || index}>
                <h3 style={{ color: "#55baff" }}>{item.heading}</h3>
                <p style={{ color: "#b5c4d2", lineHeight: 1.8 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </section>
        <section style={{ marginBottom: "75px" }}>
          <p className="eyebrow">{c.africaEyebrow}</p>
          <h2 style={headingStyle}>{c.africaTitle}</h2>
          <Paragraphs text={c.africaText} />
        </section>
        <section style={{ textAlign: "center", padding: "55px 25px", borderRadius: "18px", background: "linear-gradient(135deg, #102b40, #111923)", border: "1px solid #29445b" }}>
          <p className="eyebrow">{c.futureEyebrow}</p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 43px)", margin: "15px auto", maxWidth: "750px" }}>{c.futureTitle}</h2>
          <p style={{ color: "#b5c4d2", lineHeight: 1.9, maxWidth: "700px", margin: "auto auto 28px" }}>{c.futureText}</p>
          <Link to="/about" style={{ display: "inline-block", background: "#168bd0", color: "white", padding: "14px 24px", borderRadius: "8px", textDecoration: "none", fontWeight: 700 }}>{c.founderButton}</Link>
        </section>
      </div>
    </main>
  );
}


