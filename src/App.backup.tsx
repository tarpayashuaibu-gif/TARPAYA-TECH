import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./index.css";
import Admin from "./pages/Admin";
const products = [
  { name: "ESP32 DevKit V1", price: "₦17,000", category: "Development Boards" },
  { name: "ESP32-S3", price: "₦20,000", category: "Development Boards" },
  { name: "ESP8266", price: "₦7,000", category: "Development Boards" },
  { name: "Arduino Uno R3", price: "₦20,000", category: "Development Boards" },
  { name: "OLED Display", price: "₦10,000", category: "Displays" },
  { name: "Ultrasonic Sensor", price: "₦5,000", category: "Sensors" },
];
function Header() {
  return <header>
    <Link className="logo" to="/">TARPAYA<span>TECH.</span></Link>
    <nav>
      <Link to="/">Home</Link><Link to="/about">Founder</Link>
      <Link to="/engineering">Engineering</Link><Link to="/projects">Projects</Link>
      <Link to="/company">Company</Link><Link to="/store">Store</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  </header>;
}
function Home() {
  return <main>
    <section className="hero">
      <p className="eyebrow">INNOVATION • ENGINEERING • TECHNOLOGY</p>
      <h1>Building Technology.<br /><span>Shaping Tomorrow.</span></h1>
      <p className="intro">We explore ideas, engineer intelligent systems and develop technology solutions to address real-world challenges.</p>
      <div className="actions"><Link className="primary" to="/projects">Explore Projects ↗</Link><Link className="secondary" to="/store">Explore Store</Link></div>
      <div className="hero-mark">T</div>
    </section>
    <section className="section"><p className="eyebrow">WHAT WE DO</p><h2>Technology with a purpose.</h2>
      <div className="cards">
        <article><span>01</span><h3>Engineering</h3><p>Electronics, embedded systems and practical engineering.</p></article>
        <article><span>02</span><h3>Innovation</h3><p>Exploring ideas and turning concepts into working prototypes.</p></article>
        <article><span>03</span><h3>Technology Supply</h3><p>Access to electronic components for students, makers and developers.</p></article>
      </div>
    </section>
    <section className="banner"><p className="eyebrow">TARPAYA TECH</p><h2>Ideas deserve to become reality.</h2><Link className="primary" to="/contact">Connect with us ↗</Link></section>
  </main>;
}
function Page({ title, subtitle, children }: { title: string; subtitle: string; children?: React.ReactNode }) {
  return <main className="inner"><p className="eyebrow">TARPAYA TECH / {title.toUpperCase()}</p><h1>{title}</h1><p className="intro">{subtitle}</p>{children}</main>;
}
function Store() {
  return <Page title="TARPAYA Store" subtitle="Electronic components and development boards for builders, students and innovators.">
    <div className="products">{products.map(p => <article className="product" key={p.name}><div className="product-image">T<span>TECH</span></div><p className="eyebrow">{p.category}</p><h3>{p.name}</h3><strong>{p.price}</strong><a className="primary" href={"https://wa.me/?text=" + encodeURIComponent("Hello TARPAYA TECH, I want to order " + p.name)}>Order on WhatsApp ↗</a></article>)}</div>
    <p className="note">Prices and availability should be confirmed before ordering.</p>
  </Page>;
}
function Projects() {
  return <Page title="Projects & Innovation" subtitle="Engineering ideas, experiments and prototypes focused on practical challenges.">
    <div className="cards"><article><span>01 / ASSISTIVE TECHNOLOGY</span><h3>GestureBridge</h3><p>An assistive communication project exploring ways to help people communicate through technology.</p></article><article><span>02 / ROBOTICS</span><h3>Smart Trolley</h3><p>An experimental trolley concept using embedded systems and sensing technology.</p></article><article><span>03 / SMART SYSTEMS</span><h3>Smart Attendance</h3><p>A developing attendance system concept combining RFID and camera-based technology.</p></article></div>
  </Page>;
}
function App() {
  return <BrowserRouter><Header /><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<Page title="About the Founder" subtitle="Meet the mind and ambition behind TARPAYA TECH. Founder biography and profile details will be added here." />} />
    <Route path="/engineering" element={<Page title="Engineering & Innovation" subtitle="Exploring embedded systems, electronics, robotics and intelligent technology." />} />
    <Route path="/projects" element={<Projects />} />
    <Route path="/company" element={<Page title="Our Company" subtitle="TARPAYA TECH is an engineering and technology venture focused on innovation, practical solutions and electronic components." />} />
    <Route path="/store" element={<Store />} />
    <Route path="/contact" element={<Page title="Let's Connect" subtitle="Have a project, question or component enquiry? Reach out to TARPAYA TECH."><a className="primary" href="https://wa.me/">Contact us on WhatsApp ↗</a></Page>} />
    <Route path="/admin" element={<Admin />} />
  </Routes><footer><Link className="logo" to="/">TARPAYA<span>TECH.</span></Link><p>Engineering the future, one idea at a time.</p><small>© 2026 TARPAYA TECH. All rights reserved.</small></footer></BrowserRouter>;
}
export default App;
