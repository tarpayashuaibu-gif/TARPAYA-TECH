import ContentAdmin from "./pages/ContentAdmin";
import ReviewsAdmin from "./pages/ReviewsAdmin";
import * as React from "react";
import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router-dom";
import { supabase } from "./lib/supabase";
import "./index.css";
import Admin from "./pages/Admin";
import Company from "./pages/Company";
import Founder from "./pages/Founder";
function Header() {
  return <header>
    <Link className="logo" to="/">TARPAYA<span>TECH.</span></Link>
    <nav>
      <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>Founder</NavLink>
      <NavLink to="/engineering" className={({ isActive }) => isActive ? "active" : ""}>Engineering</NavLink>
      <NavLink to="/projects" className={({ isActive }) => isActive ? "active" : ""}>Projects</NavLink>
      <NavLink to="/company" className={({ isActive }) => isActive ? "active" : ""}>Company</NavLink>
      <NavLink to="/store" className={({ isActive }) => isActive ? "active" : ""}>Store</NavLink>
      <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>Contact</NavLink>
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
  type Product = {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    image_url: string | null;
    stock: number;
    available: boolean;
  };
  const [products, setProducts] = React.useState<Product[]>([]);
  const [cart, setCart] = React.useState<Record<string, number>>({});
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState("All");
  const [loading, setLoading] = React.useState(true);
  React.useEffect(() => {
    async function loadProducts() {
      const { data, error } = await supabase
        .from("products")
        .select("id, name, description, price, category, image_url, stock, available")
        .eq("available", true)
        .order("created_at", { ascending: false });
      if (error) {
        console.error("Product loading error:", error.message);
      } else {
        setProducts((data || []) as Product[]);
      }
      setLoading(false);
    }
    loadProducts();
  }, []);
  const categories = ["All", ...Array.from(new Set(products.map(p => p.category).filter(Boolean)))];
  const filtered = products.filter(p =>
    (category === "All" || p.category === category) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) ||
     (p.description || "").toLowerCase().includes(search.toLowerCase()))
  );
  const cartItems = products.filter(p => (cart[p.id] || 0) > 0);
  const total = cartItems.reduce((sum, p) => sum + p.price * cart[p.id], 0);
  const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  function changeQuantity(product: Product, amount: number) {
    setCart(previous => {
      const next = { ...previous };
      const quantity = (next[product.id] || 0) + amount;
      if (quantity <= 0) delete next[product.id];
      else if (quantity <= product.stock) next[product.id] = quantity;
      return next;
    });
  }
  function checkout() {
    if (!cartItems.length) return;
    const lines = cartItems.map(p =>
      `${p.name} x ${cart[p.id]} = NGN ${(p.price * cart[p.id]).toLocaleString()}`
    );
    const message =
      `Hello TARPAYA TECH, I would like to place an order:\n\n${lines.join("\n")}\n\nTotal: NGN ${total.toLocaleString()}\n\nPlease confirm availability and delivery details.`;
    window.open(
      `https://wa.me/2349025213795?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }
  const money = (amount: number) => `₦${Number(amount).toLocaleString()}`;
  return (
    <main style={{ background: "#080d13", color: "#edf4fa", minHeight: "100vh", paddingBottom: "70px" }}>
      <section style={{
        padding: "65px 6%",
        background: "radial-gradient(ellipse at 80% 10%, #12304a, #080d13 70%)",
        borderBottom: "1px solid #263747"
      }}>
        <div style={{ maxWidth: "1150px", margin: "auto" }}>
          <p style={{ color: "#55baff", letterSpacing: "3px", fontSize: "12px", fontWeight: 800 }}>TARPAYA TECH STORE</p>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 62px)", margin: "15px 0" }}>
            Components for <span style={{ color: "#55baff" }}>builders.</span>
          </h1>
          <p style={{ color: "#b5c4d2", fontSize: "17px", lineHeight: 1.8, maxWidth: "680px" }}>
            Discover electronics components and development boards for your
            engineering projects, robotics experiments and innovative ideas.
          </p>
          <p style={{ color: "#8ea6b9", marginTop: "22px" }}>
            Browse products, build your cart and order directly through WhatsApp.
          </p>
        </div>
      </section>
      <div style={{ maxWidth: "1150px", margin: "auto", padding: "35px 6%" }}>
        <div style={{
          display: "flex", flexWrap: "wrap", gap: "12px",
          alignItems: "center", justifyContent: "space-between", marginBottom: "25px"
        }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search components..."
            style={{
              flex: "1 1 250px", minWidth: 0, padding: "14px",
              borderRadius: "9px", border: "1px solid #34495c",
              background: "#111923", color: "white", fontSize: "15px"
            }}
          />
          <div style={{
            background: "#142638", padding: "12px 18px",
            borderRadius: "9px", color: "#75caff", fontWeight: 700
          }}>
            Cart: {count} item{count === 1 ? "" : "s"} · {money(total)}
          </div>
        </div>
        <div style={{ display: "flex", gap: "9px", flexWrap: "wrap", marginBottom: "30px" }}>
          {categories.map(c => (
            <button key={c} onClick={() => setCategory(c)} style={{
              padding: "9px 15px", borderRadius: "30px",
              border: category === c ? "1px solid #55baff" : "1px solid #34495c",
              background: category === c ? "#123653" : "#111923",
              color: category === c ? "#75caff" : "#c2cfda",
              cursor: "pointer"
            }}>{c}</button>
          ))}
        </div>
        {loading ? (
          <p style={{ color: "#aebdcb" }}>Loading products...</p>
        ) : filtered.length === 0 ? (
          <div style={{ padding: "40px 15px", textAlign: "center", background: "#111923", borderRadius: "14px" }}>
            <h2>No products found</h2>
            <p style={{ color: "#aebdcb" }}>Try another search or check back soon.</p>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "20px"
          }}>
            {filtered.map(product => (
              <article key={product.id} style={{
                background: "#111923", border: "1px solid #293a4b",
                borderRadius: "14px", overflow: "hidden"
              }}>
                <div style={{
                  height: "210px", background: "#172432",
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                  {product.image_url ? (
                    <img src={product.image_url} alt={product.name} style={{
                      width: "100%", height: "100%", objectFit: "contain",
                      padding: "12px"
                    }} />
                  ) : (
                    <div style={{ color: "#55baff", fontSize: "40px", fontWeight: 800 }}>T<span style={{ color: "white" }}>TECH</span></div>
                  )}
                </div>
                <div style={{ padding: "18px" }}>
                  <p style={{ color: "#55baff", fontSize: "12px", margin: "0 0 8px" }}>{product.category || "Electronics"}</p>
                  <h3 style={{ fontSize: "19px", margin: "0 0 10px" }}>{product.name}</h3>
                  <p style={{ color: "#aebdcb", fontSize: "14px", lineHeight: 1.6, minHeight: "44px" }}>
                    {product.description || "Quality component for your next engineering project."}
                  </p>
                  <h3 style={{ color: "#65c2ff", fontSize: "23px", margin: "14px 0 8px" }}>{money(product.price)}</h3>
                  <p style={{ color: product.stock > 0 ? "#8fd7a7" : "#ff9999", fontSize: "13px" }}>
                    {product.stock > 0 ? `${product.stock} available` : "Out of stock"}
                  </p>
                  <div style={{ display: "flex", gap: "9px", alignItems: "center", marginTop: "14px" }}>
                    <button disabled={product.stock <= 0} onClick={() => changeQuantity(product, -1)} style={{
                      padding: "9px 14px", background: "#26394b", color: "white",
                      border: 0, borderRadius: "7px", cursor: "pointer"
                    }}>−</button>
                    <strong>{cart[product.id] || 0}</strong>
                    <button disabled={product.stock <= (cart[product.id] || 0)} onClick={() => changeQuantity(product, 1)} style={{
                      padding: "9px 14px", background: "#168bd0", color: "white",
                      border: 0, borderRadius: "7px", cursor: "pointer"
                    }}>+</button>
                    <span style={{ color: "#8ea6b9", fontSize: "12px" }}>Quantity</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
        <section style={{
          marginTop: "45px", padding: "25px",
          background: "#111923", border: "1px solid #29445b",
          borderRadius: "15px"
        }}>
          <h2 style={{ marginTop: 0 }}>Your shopping cart</h2>
          {cartItems.length === 0 ? (
            <p style={{ color: "#aebdcb" }}>Your cart is empty. Add products to begin your order.</p>
          ) : (
            <>
              {cartItems.map(p => (
                <div key={p.id} style={{
                  display: "flex", flexWrap: "wrap", gap: "12px",
                  justifyContent: "space-between", padding: "12px 0",
                  borderBottom: "1px solid #293a4b"
                }}>
                  <span>{p.name} × {cart[p.id]}</span>
                  <strong>{money(p.price * cart[p.id])}</strong>
                </div>
              ))}
              <h2 style={{ color: "#65c2ff" }}>Total: {money(total)}</h2>
              <button onClick={checkout} style={{
                width: "100%", padding: "16px", background: "#168b54",
                color: "white", border: 0, borderRadius: "9px",
                fontSize: "16px", fontWeight: 800, cursor: "pointer"
              }}>
                Order through WhatsApp
              </button>
              <p style={{ color: "#8ea6b9", fontSize: "12px", lineHeight: 1.6 }}>
                Your order details will be sent to TARPAYA TECH on WhatsApp.
                Availability, delivery and payment will be confirmed directly.
              </p>
            </>
          )}
        </section>
      </div>
    
        <CustomerReviews />
        </main>
  );
}
function CustomerReviews() {
  const [name, setName] = React.useState("");
  const [rating, setRating] = React.useState("5");
  const [review, setReview] = React.useState("");
  const [reviews, setReviews] = React.useState<any[]>([]);
  const [message, setMessage] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  async function loadReviews() {
    const { data, error } = await supabase
      .from("product_reviews")
      .select("id, customer_name, rating, review, created_at")
      .eq("approved", true)
      .order("created_at", { ascending: false });
    if (!error) setReviews(data || []);
  }
  React.useEffect(() => {
    loadReviews();
  }, []);
  async function submitReview(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");
    const { error } = await supabase.from("product_reviews").insert({
      customer_name: name.trim(),
      rating: Number(rating),
      review: review.trim(),
      approved: false
    });
    if (error) {
      setMessage("We couldn't submit your review. Please try again.");
    } else {
      setMessage("Thank you! Your review has been submitted for approval.");
      setName("");
      setRating("5");
      setReview("");
    }
    setSubmitting(false);
  }
  return (
    <section style={{
      marginTop: "65px",
      padding: "clamp(22px, 4vw, 38px)",
      background: "#111923",
      border: "1px solid #293a4b",
      borderRadius: "16px"
    }}>
      <p style={{ color: "#55baff", letterSpacing: "3px", fontSize: "12px", fontWeight: 800 }}>
        CUSTOMER FEEDBACK
      </p>
      <h2 style={{ fontSize: "clamp(26px, 4vw, 36px)", margin: "10px 0" }}>
        What our customers say
      </h2>
      <p style={{ color: "#aebdcb", lineHeight: 1.8 }}>
        Your experience matters to us. Share your feedback and help other
        engineering enthusiasts discover TARPAYA TECH.
      </p>
      {reviews.length === 0 ? (
        <p style={{ color: "#8ea6b9", padding: "15px 0" }}>
          Be among the first customers to share a review.
        </p>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "14px",
          margin: "25px 0"
        }}>
          {reviews.map(item => (
            <article key={item.id} style={{
              padding: "18px",
              background: "#172432",
              border: "1px solid #293a4b",
              borderRadius: "12px"
            }}>
              <div style={{ color: "#ffc45c", fontSize: "19px" }}>
                {"★".repeat(item.rating)}{"☆".repeat(5 - item.rating)}
              </div>
              <p style={{ color: "#d0dbe4", lineHeight: 1.8 }}>{item.review}</p>
              <strong>{item.customer_name}</strong>
            </article>
          ))}
        </div>
      )}
      <div style={{ borderTop: "1px solid #293a4b", paddingTop: "25px", marginTop: "25px" }}>
        <h3 style={{ fontSize: "21px" }}>Write a review</h3>
        <form onSubmit={submitReview} style={{
          display: "grid",
          gap: "13px",
          maxWidth: "650px"
        }}>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Your name"
            required
            minLength={2}
            maxLength={80}
            style={{
              padding: "13px",
              background: "#080d13",
              border: "1px solid #34495c",
              borderRadius: "8px",
              color: "white"
            }}
          />
          <select
            value={rating}
            onChange={e => setRating(e.target.value)}
            style={{
              padding: "13px",
              background: "#080d13",
              border: "1px solid #34495c",
              borderRadius: "8px",
              color: "white"
            }}
          >
            <option value="5">★★★★★ — Excellent</option>
            <option value="4">★★★★ — Very good</option>
            <option value="3">★★★ — Good</option>
            <option value="2">★★ — Fair</option>
            <option value="1">★ — Poor</option>
          </select>
          <textarea
            value={review}
            onChange={e => setReview(e.target.value)}
            placeholder="Tell us about your experience..."
            required
            minLength={5}
            maxLength={1500}
            rows={5}
            style={{
              padding: "13px",
              background: "#080d13",
              border: "1px solid #34495c",
              borderRadius: "8px",
              color: "white",
              resize: "vertical"
            }}
          />
          <button
            type="submit"
            disabled={submitting}
            style={{
              padding: "14px",
              background: "#168bd0",
              color: "white",
              border: 0,
              borderRadius: "8px",
              fontWeight: 800,
              cursor: "pointer"
            }}
          >
            {submitting ? "Submitting..." : "Submit review"}
          </button>
          {message && <p style={{ color: "#75caff" }}>{message}</p>}
        </form>
        <p style={{ color: "#8194a6", fontSize: "12px", marginTop: "15px" }}>
          Reviews are checked by our team before they appear publicly.
        </p>
      </div>
    </section>
  );
}
function Projects() {
  const defaults = [
    { id: "gesture", title: "GestureBridge", description: "An assistive communication project exploring how hand gestures and embedded technology can help people communicate more easily.", status: "Development project" },
    { id: "trolley", title: "Smart Trolley", description: "An experimental robotics concept focused on developing a trolley capable of following a user through intelligent sensing and control.", status: "Experimental concept" },
    { id: "attendance", title: "Smart Attendance System", description: "A developing attendance system concept exploring RFID and camera-based identification to support organised attendance management.", status: "Development concept" }
  ];
  const [projects, setProjects] = React.useState<any[]>(defaults);
  React.useEffect(() => {
    let active = true;
    async function loadProjects() {
      const { data, error } = await supabase
        .from("projects")
        .select("id, title, description, status")
        .order("created_at", { ascending: false });
      if (!error && active && data && data.length > 0) {
        setProjects(data);
      }
    }
    loadProjects();
    return () => { active = false; };
  }, []);
  return (
    <Page
      title="Projects & Innovation"
      subtitle="Exploring engineering ideas, developing intelligent systems and building technology with practical purpose."
    >
      <section className="cards">
        {projects.map((project, index) => (
          <article key={project.id}>
            <span>{String(index + 1).padStart(2, "0")} / TARPAYA INNOVATION</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <strong>{project.status || "In development"}</strong>
          </article>
        ))}
      </section>
      <section className="banner">
        <p className="eyebrow">THE TARPAYA APPROACH</p>
        <h2>From imagination to engineering.</h2>
        <p>Every meaningful innovation begins with a question, an idea and the determination to build something useful.</p>
        <Link className="primary" to="/contact">Discuss an Engineering Idea ↗</Link>
      </section>
    </Page>
  );
}function App() {
  return <BrowserRouter><Header /><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<Founder />} />
    <Route path="/engineering" element={<Page title="Engineering & Innovation" subtitle="Exploring embedded systems, electronics, robotics and intelligent technology." />} />
    <Route path="/projects" element={<Projects />} />
    <Route path="/company" element={<Company />} />
    <Route path="/store" element={<Store />} />
    <Route path="/contact" element={<Page title="Let's Connect" subtitle="Have a project, question or component enquiry? Reach out to TARPAYA TECH."><a className="primary" href="https://wa.me/2349025213795">Contact us on WhatsApp ↗</a></Page>} />
    <Route path="/admin" element={<Admin />} />
            <Route path="/admin/reviews" element={<ReviewsAdmin />} />
                  <Route path="/admin/content" element={<ContentAdmin />} />
        </Routes><footer><Link className="logo" to="/">TARPAYA<span>TECH.</span></Link><p>Engineering the future, one idea at a time.</p><small>© 2026 TARPAYA TECH. All rights reserved.</small><p><Link className="owner-link" to="/admin">Owner Login ↗</Link></p></footer></BrowserRouter>;
}
export default App;















