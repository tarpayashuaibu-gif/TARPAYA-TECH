import { Link } from "react-router-dom";
import { useSiteContent } from "../lib/siteContent";
export const founderDefaults = {
  eyebrow: "TARPAYA TECH / THE FOUNDER",
  photoUrl: "/founder.png",
  name: "TARPAYA SHUAIBU",
  role: "Founder. Inventor. Technology Innovator.",
  intro: "I am Tarpaya Shuaibu, the founder of TARPAYA TECH, driven by a vision to create meaningful technology and engineer solutions to real-world problems.",
  biography: "I see technology as more than computers, circuits and machines. I see it as a powerful tool for solving challenges, improving lives and creating opportunities. My ambition is to become an inventor who develops practical products that respond to the needs of people and communities, particularly across Africa.",
  journeyHeading: "My Engineering Journey",
  journey: "I am studying Computer Engineering at the University of Maiduguri. My interests include electronics, embedded systems, robotics, artificial intelligence, the Internet of Things and intelligent machines.",
  learning: "I enjoy exploring how hardware and software work together to turn an idea into something useful. I believe that learning, experimentation, persistence and continuous improvement are essential to becoming a capable engineer and inventor.",
  projectsHeading: "Beyond Ideas: Building Solutions",
  projects: "My interests extend into assistive technology, smart systems, autonomous robotics and engineering products. Projects such as GestureBridge, the Smart Trolley and Smart Attendance reflect the kinds of challenges I want to explore through engineering.",
  platform: "Through TARPAYA TECH, I am building a platform that brings together engineering, innovation, technology products and the ambition to develop solutions with practical value.",
  visionHeading: "My Vision",
  vision: "I want to contribute to a future where African innovators are not only users of technology but creators of it. I believe great ideas can emerge anywhere, and that determination, knowledge and access to the right tools can turn those ideas into reality.",
  closing: "This is the vision behind TARPAYA TECH: building intelligence, creating impact and shaping tomorrow through technology.",
  primaryCta: "Explore My Projects",
  secondaryCta: "Connect with TARPAYA TECH"
};
export default function Founder() {
  const content = useSiteContent("founder", founderDefaults);
  return (
    <main className="inner">
      <p className="eyebrow">{content.eyebrow}</p>
      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "42px",
        alignItems: "center",
        marginTop: "35px"
      }}>
        <div>
          <img
            src={content.photoUrl || "/founder.png"}
            alt={`${content.name}, founder of TARPAYA TECH`}
            style={{
              width: "100%",
              maxWidth: "460px",
              maxHeight: "620px",
              objectFit: "cover",
              objectPosition: "center 25%",
              borderRadius: "18px",
              border: "1px solid #287dff"
            }}
          />
        </div>
        <div>
          <p className="eyebrow">THE MIND BEHIND TARPAYA TECH</p>
          <h1 style={{
            letterSpacing: "3px",
            textTransform: "uppercase",
            lineHeight: "1.15"
          }}>{content.name}</h1>
          <h2>{content.role}</h2>
          <p className="intro">{content.intro}</p>
          <p>{content.biography}</p>
          <h2>{content.journeyHeading}</h2>
          <p>{content.journey}</p>
          <p>{content.learning}</p>
          <h2>{content.projectsHeading}</h2>
          <p>{content.projects}</p>
          <p>{content.platform}</p>
          <h2>{content.visionHeading}</h2>
          <p>{content.vision}</p>
          <p>{content.closing}</p>
          <div className="actions">
            <Link className="primary" to="/projects">{content.primaryCta}</Link>
            <Link className="secondary" to="/contact">{content.secondaryCta}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}


