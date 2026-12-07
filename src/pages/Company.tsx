import { Link } from "react-router-dom";
export default function Company() {
  const sections = [
    {
      number: "01",
      title: "Electronics & Embedded Systems",
      text: "We explore the world of electronic hardware, microcontrollers, sensors and embedded systems. Our focus is on making technology more accessible while developing practical solutions for everyday challenges."
    },
    {
      number: "02",
      title: "Robotics & Automation",
      text: "We are interested in intelligent machines that can interact with their environment, perform useful tasks and support people. Our direction includes autonomous systems, assistive robotics and smart automation."
    },
    {
      number: "03",
      title: "Artificial Intelligence",
      text: "We see AI as an important tool for the next generation of African innovation. We explore intelligent software, computer vision, voice interaction and systems that can make technology more useful."
    },
    {
      number: "04",
      title: "Internet of Things",
      text: "Connected devices can help people monitor, control and understand their surroundings. We explore IoT systems for homes, education, agriculture, industry and other practical applications."
    },
    {
      number: "05",
      title: "Technology & Components",
      text: "Access to electronic components is an important part of engineering education and innovation. Through TARPAYA TECH, we aim to make useful electronics components and development tools easier to access."
    },
    {
      number: "06",
      title: "Research & Product Development",
      text: "We believe good products begin with understanding real problems. We explore ideas, study technologies, experiment with prototypes and work toward solutions that can grow into useful products."
    }
  ];
  const values = [
    ["Innovation", "We look beyond existing solutions and explore better ways to solve problems."],
    ["Practical Impact", "We value technology that addresses real needs and improves everyday life."],
    ["Learning", "We believe continuous learning, experimentation and improvement are essential to progress."],
    ["Integrity", "We aim to build with honesty, responsibility and respect for the people who use our work."],
    ["African Potential", "We believe African talent can create technologies that contribute to the world."],
    ["Long-term Thinking", "We are building with a vision that goes beyond temporary trends and quick results."]
  ];
  const card = {
    background: "#111923",
    border: "1px solid #263444",
    borderRadius: "16px",
    padding: "25px"
  } as const;
  return (
    <main style={{ background: "#080d13", color: "#eaf1f8", minHeight: "100vh" }}>
      <section style={{
        padding: "90px 7% 85px",
        background: "radial-gradient(ellipse at 80% 20%, #12304a 0%, #0b1723 38%, #080d13 75%)",
        borderBottom: "1px solid #243343"
      }}>
        <div style={{ maxWidth: "1150px", margin: "auto" }}>
          <p style={{ color: "#54b9ff", letterSpacing: "4px", fontSize: "12px", fontWeight: 800 }}>
            ABOUT TARPAYA TECH
          </p>
          <h1 style={{
            fontSize: "clamp(42px, 7vw, 76px)",
            lineHeight: 1.08,
            maxWidth: "850px",
            margin: "20px 0",
            fontWeight: 850
          }}>
            Engineering ideas.<br />
            <span style={{ color: "#55baff" }}>Building possibilities.</span>
          </h1>
          <p style={{
            color: "#b5c4d2",
            fontSize: "18px",
            lineHeight: 1.9,
            maxWidth: "790px"
          }}>
            TARPAYA TECH is an emerging technology and engineering venture driven by
            curiosity, creativity and the ambition to develop practical solutions
            to real-world problems. We are interested in the technologies shaping
            tomorrow — and in making them meaningful for people today.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "13px", marginTop: "32px" }}>
            <Link to="/projects" style={{
              background: "#168bd0", color: "white", padding: "14px 23px",
              borderRadius: "8px", textDecoration: "none", fontWeight: 700
            }}>Explore our projects</Link>
            <Link to="/contact" style={{
              border: "1px solid #52677b", color: "#eaf1f8", padding: "14px 23px",
              borderRadius: "8px", textDecoration: "none", fontWeight: 700
            }}>Contact TARPAYA TECH</Link>
          </div>
        </div>
      </section>
      <div style={{ maxWidth: "1150px", margin: "auto", padding: "65px 7%" }}>
        <section style={{ marginBottom: "75px" }}>
          <p style={{ color: "#55baff", letterSpacing: "3px", fontSize: "12px", fontWeight: 800 }}>
            WHO WE ARE
          </p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", margin: "12px 0 20px" }}>
            A technology venture with a bigger purpose
          </h2>
          <p style={{ color: "#b5c4d2", lineHeight: 2, fontSize: "16px", maxWidth: "950px" }}>
            TARPAYA TECH exists around one central belief: technology should not
            simply be something people consume. It should also be something people
            understand, create and use to solve problems.
            <br /><br />
            Our interests bring together engineering, electronics, software and
            emerging technologies. We are building an environment where ideas can
            be explored, prototypes can be developed, technical knowledge can grow
            and useful products can take shape.
            <br /><br />
            We recognise that many communities face challenges that could benefit
            from locally relevant technological solutions. We want to contribute
            to addressing those challenges through experimentation, responsible
            engineering and continuous improvement.
            <br /><br />
            TARPAYA TECH is an evolving venture. Some of our work is at the
            exploration and development stage, while our wider ambition is to grow
            into a technology company capable of researching, developing and
            delivering impactful products.
          </p>
        </section>
        <section style={{ marginBottom: "75px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
            <div style={{ ...card, borderTop: "3px solid #168bd0" }}>
              <p style={{ color: "#55baff", fontWeight: 800, letterSpacing: "2px", fontSize: "12px" }}>OUR MISSION</p>
              <h2 style={{ fontSize: "27px" }}>Create technology with purpose.</h2>
              <p style={{ color: "#b5c4d2", lineHeight: 1.9 }}>
                To explore, develop and promote practical technological solutions
                through engineering, research, creativity and innovation — with
                the goal of addressing meaningful problems in our communities and beyond.
              </p>
            </div>
            <div style={{ ...card, borderTop: "3px solid #8d73ff" }}>
              <p style={{ color: "#a995ff", fontWeight: 800, letterSpacing: "2px", fontSize: "12px" }}>OUR VISION</p>
              <h2 style={{ fontSize: "27px" }}>Build for the future.</h2>
              <p style={{ color: "#b5c4d2", lineHeight: 1.9 }}>
                To grow into a respected African technology company known for
                engineering excellence, original products and intelligent
                solutions that make a positive difference in the world.
              </p>
            </div>
          </div>
        </section>
        <section style={{ marginBottom: "75px" }}>
          <p style={{ color: "#55baff", letterSpacing: "3px", fontSize: "12px", fontWeight: 800 }}>
            WHAT WE DO
          </p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", margin: "12px 0" }}>
            Our areas of exploration
          </h2>
          <p style={{ color: "#aebdcb", lineHeight: 1.8, maxWidth: "760px", marginBottom: "28px" }}>
            Our work connects different fields of technology. These are the areas
            guiding our current interests and long-term development.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "17px" }}>
            {sections.map((item) => (
              <article key={item.number} style={card}>
                <p style={{ color: "#55baff", fontWeight: 800, fontSize: "13px" }}>{item.number}</p>
                <h3 style={{ fontSize: "20px", margin: "10px 0" }}>{item.title}</h3>
                <p style={{ color: "#aebdcb", lineHeight: 1.85, margin: 0 }}>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section style={{ marginBottom: "75px" }}>
          <p style={{ color: "#55baff", letterSpacing: "3px", fontSize: "12px", fontWeight: 800 }}>
            WHAT GUIDES US
          </p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", margin: "12px 0 25px" }}>
            Our core values
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "17px" }}>
            {values.map(([heading, description]) => (
              <div key={heading} style={{ padding: "19px 0", borderBottom: "1px solid #293847" }}>
                <h3 style={{ color: "#eaf1f8", fontSize: "19px" }}>{heading}</h3>
                <p style={{ color: "#aebdcb", lineHeight: 1.8 }}>{description}</p>
              </div>
            ))}
          </div>
        </section>
        <section style={{ ...card, padding: "clamp(25px, 5vw, 48px)", marginBottom: "75px" }}>
          <p style={{ color: "#55baff", letterSpacing: "3px", fontSize: "12px", fontWeight: 800 }}>
            OUR APPROACH
          </p>
          <h2 style={{ fontSize: "clamp(27px, 4vw, 39px)", margin: "12px 0 20px" }}>
            From identifying problems to exploring solutions
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "25px" }}>
            {[
              ["01 — Understand", "We study real challenges and identify where technology may help."],
              ["02 — Explore", "We research ideas, technologies and possible approaches."],
              ["03 — Develop", "We experiment, design and work toward practical prototypes."],
              ["04 — Improve", "We learn from testing, feedback and continuous refinement."]
            ].map(([heading, description]) => (
              <div key={heading}>
                <h3 style={{ color: "#55baff" }}>{heading}</h3>
                <p style={{ color: "#b5c4d2", lineHeight: 1.8 }}>{description}</p>
              </div>
            ))}
          </div>
        </section>
        <section style={{ marginBottom: "75px" }}>
          <p style={{ color: "#55baff", letterSpacing: "3px", fontSize: "12px", fontWeight: 800 }}>
            OUR AFRICAN PERSPECTIVE
          </p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", margin: "12px 0 18px" }}>
            Local challenges. Global possibilities.
          </h2>
          <p style={{ color: "#b5c4d2", lineHeight: 2, fontSize: "16px", maxWidth: "950px" }}>
            Africa has talented people, ambitious young engineers and challenges
            that deserve thoughtful solutions. We believe the continent should
            play an active role in creating the technologies that shape its future.
            <br /><br />
            Our ambition is to contribute to that future by encouraging practical
            engineering, supporting access to technology and developing solutions
            informed by the needs of the people who will use them. We are starting
            with learning, experimentation and small steps, while keeping a much
            larger vision in view.
          </p>
        </section>
        <section style={{
          textAlign: "center", padding: "55px 25px",
          borderRadius: "18px",
          background: "linear-gradient(135deg, #102b40, #111923)",
          border: "1px solid #29445b"
        }}>
          <p style={{ color: "#55baff", letterSpacing: "3px", fontSize: "12px", fontWeight: 800 }}>
            THE FUTURE WE ARE BUILDING
          </p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 43px)", margin: "15px auto", maxWidth: "750px" }}>
            We are not just interested in what technology can do today.
          </h2>
          <p style={{ color: "#b5c4d2", lineHeight: 1.9, maxWidth: "700px", margin: "auto auto 28px" }}>
            We are interested in what it can become when creativity meets
            engineering, when young minds get the opportunity to build, and when
            innovation is driven by real human needs.
          </p>
          <Link to="/about" style={{
            display: "inline-block", background: "#168bd0", color: "white",
            padding: "14px 24px", borderRadius: "8px",
            textDecoration: "none", fontWeight: 700
          }}>Meet our founder</Link>
        </section>
      </div>
    </main>
  );
}
