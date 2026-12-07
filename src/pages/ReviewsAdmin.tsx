import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
type Review = {
  id: string;
  customer_name: string;
  rating: number;
  review: string;
  approved: boolean;
  created_at: string;
};
export default function ReviewsAdmin() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [message, setMessage] = useState("");
  async function loadReviews() {
    setLoading(true);
    const { data: userData } = await supabase.auth.getUser();
    const user = userData.user;
    if (!user) {
      setAuthorized(false);
      setLoading(false);
      return;
    }
    const { data: admin } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();
    if (!admin) {
      setAuthorized(false);
      setLoading(false);
      return;
    }
    setAuthorized(true);
    const { data, error } = await supabase
      .from("product_reviews")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) setMessage(error.message);
    else setReviews((data || []) as Review[]);
    setLoading(false);
  }
  useEffect(() => {
    loadReviews();
  }, []);
  async function approveReview(id: string, approved: boolean) {
    const { error } = await supabase
      .from("product_reviews")
      .update({ approved })
      .eq("id", id);
    if (error) setMessage(error.message);
    else {
      setMessage(approved ? "Review approved." : "Review hidden.");
      await loadReviews();
    }
  }
  async function deleteReview(id: string) {
    if (!window.confirm("Permanently delete this review?")) return;
    const { error } = await supabase
      .from("product_reviews")
      .delete()
      .eq("id", id);
    if (error) setMessage(error.message);
    else {
      setMessage("Review deleted.");
      await loadReviews();
    }
  }
  const panel = {
    background: "#111923",
    border: "1px solid #293a4b",
    borderRadius: "13px",
    padding: "20px",
    marginBottom: "16px"
  } as const;
  return (
    <main style={{ background: "#080d13", color: "#edf4fa", minHeight: "100vh", padding: "35px 6%" }}>
      <div style={{ maxWidth: "1000px", margin: "auto" }}>
        <Link to="/tarpaya-control-8f3c9b2d" style={{ color: "#55baff", textDecoration: "none" }}>← Back to Admin</Link>
        <h1 style={{ fontSize: "34px", marginBottom: "8px" }}>Customer Reviews</h1>
        <p style={{ color: "#aebdcb" }}>Review customer feedback before it appears publicly.</p>
        {message && <p style={{ color: "#75caff" }}>{message}</p>}
        {loading ? (
          <p>Loading reviews...</p>
        ) : !authorized ? (
          <section style={panel}>
            <h2>Admin access required</h2>
            <p style={{ color: "#aebdcb" }}>Please sign in with your TARPAYA TECH administrator account.</p>
            <Link to="/tarpaya-control-8f3c9b2d" style={{ color: "#55baff" }}>Go to Admin Login</Link>
          </section>
        ) : reviews.length === 0 ? (
          <section style={panel}>
            <h2>No reviews yet</h2>
            <p style={{ color: "#aebdcb" }}>Customer submissions will appear here.</p>
          </section>
        ) : (
          <>
            <p style={{ color: "#aebdcb" }}>
              {reviews.filter(r => !r.approved).length} awaiting approval · {reviews.filter(r => r.approved).length} published
            </p>
            {reviews.map(review => (
              <article key={review.id} style={panel}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
                  <strong style={{ fontSize: "18px" }}>{review.customer_name}</strong>
                  <span style={{ color: "#ffc45c" }}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span>
                </div>
                <p style={{ color: "#aebdcb", lineHeight: 1.8 }}>{review.review}</p>
                <small style={{ color: "#8194a6" }}>{new Date(review.created_at).toLocaleString()}</small>
                <p>
                  <span style={{ color: review.approved ? "#8fd7a7" : "#ffc45c" }}>
                    {review.approved ? "Published" : "Waiting for approval"}
                  </span>
                </p>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <button onClick={() => approveReview(review.id, !review.approved)} style={{
                    padding: "10px 16px", border: 0, borderRadius: "7px",
                    background: review.approved ? "#455466" : "#168b54",
                    color: "white", cursor: "pointer"
                  }}>
                    {review.approved ? "Hide Review" : "Approve Review"}
                  </button>
                  <button onClick={() => deleteReview(review.id)} style={{
                    padding: "10px 16px", border: "1px solid #a94a4a",
                    borderRadius: "7px", background: "transparent",
                    color: "#ff9999", cursor: "pointer"
                  }}>Delete</button>
                </div>
              </article>
            ))}
          </>
        )}
      </div>
    </main>
  );
}
