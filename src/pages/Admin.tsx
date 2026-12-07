import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  available: boolean;
  image_url?: string | null;
};
const emptyForm = {
  name: "",
  description: "",
  price: "",
  category: "Development Boards",
  stock: "0"
};
export default function Admin() {
  const [session, setSession] = useState<any>(null);
  const [authorized, setAuthorized] = useState(false);
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [existingImageUrl, setExistingImageUrl] = useState("");
  useEffect(() => {
    if (!imagePreview) return;
    return () => URL.revokeObjectURL(imagePreview);
  }, [imagePreview]);
  async function verifyUser(user: any) {
    if (!user) {
      setSession(null);
      setAuthorized(false);
      setProducts([]);
      setChecking(false);
      return;
    }
    const { data, error } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();
    setSession(user);
    setAuthorized(!error && !!data);
    setChecking(false);
    if (!error && data) {
      await loadProducts();
    } else {
      await supabase.auth.signOut();
    }
  }
  async function loadProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) setMessage(error.message);
    else setProducts(data || []);
  }
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      verifyUser(data.session?.user || null);
    });
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        verifyUser(session?.user || null);
      }
    );
    return () => listener.subscription.unsubscribe();
  }, []);
  async function login(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (error) {
      setMessage(error.message);
    } else if (data.user) {
      await verifyUser(data.user);
      setMessage("Checking administrator access...");
    }
    setBusy(false);
  }
  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setMessage("Please select a JPG, PNG or WEBP image.");
      e.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image must be 5 MB or smaller.");
      e.target.value = "";
      return;
    }
    setSelectedFile(file);
    setImagePreview(URL.createObjectURL(file));
    setMessage("");
  }
  async function uploadProductImage() {
    if (!selectedFile) return existingImageUrl || null;
    const safeName = selectedFile.name.replace(/[^a-zA-Z0-9._-]/g, "-");
    const filePath = `${Date.now()}-${safeName}`;
    const { error } = await supabase.storage
      .from("product-images")
      .upload(filePath, selectedFile, {
        cacheControl: "3600",
        upsert: false
      });
    if (error) throw error;
    const { data } = supabase.storage
      .from("product-images")
      .getPublicUrl(filePath);
    return data.publicUrl;
  }
  function resetForm() {
    setForm(emptyForm);
    setEditing(null);
    setSelectedFile(null);
    setImagePreview("");
    setExistingImageUrl("");
  }
  async function saveProduct(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    const price = Number(form.price);
    const stock = Number(form.stock);
    if (
      !form.name.trim() ||
      !Number.isFinite(price) ||
      price < 0 ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      setMessage("Please enter valid product details.");
      setBusy(false);
      return;
    }
    try {
      const imageUrl = await uploadProductImage();
      const item = {
        name: form.name.trim(),
        description: form.description.trim(),
        price,
        category: form.category.trim() || "General",
        stock,
        available: true,
        image_url: imageUrl
      };
      const result = editing
        ? await supabase.from("products").update(item).eq("id", editing)
        : await supabase.from("products").insert(item);
      if (result.error) {
        setMessage(result.error.message);
      } else {
        setMessage(
          editing ? "Product updated successfully." : "Product added successfully."
        );
        resetForm();
        await loadProducts();
      }
    } catch (error: any) {
      setMessage(error.message || "Image upload failed.");
    }
    setBusy(false);
  }
  function editProduct(product: Product) {
    setEditing(product.id);
    setForm({
      name: product.name,
      description: product.description || "",
      price: String(product.price),
      category: product.category || "General",
      stock: String(product.stock)
    });
    setExistingImageUrl(product.image_url || "");
    setSelectedFile(null);
    setImagePreview("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function deleteProduct(id: string) {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) setMessage(error.message);
    else {
      setMessage("Product deleted.");
      await loadProducts();
    }
  }
  async function logout() {
    await supabase.auth.signOut();
    setAuthorized(false);
    setSession(null);
  }
  if (checking) {
    return <main className="inner"><h2>Checking administrator access...</h2></main>;
  }
  if (!authorized) {
    return (
      <main className="inner">
        <p className="eyebrow">TARPAYA TECH / SECURE ACCESS</p>
        <h1>Owner Login</h1>
        <p className="intro">Private administration portal. Authorized account only.</p>
        <form className="admin-form" onSubmit={login}>
          <label>Email address</label>
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} />
          <label>Password</label>
          <input type="password" required value={password} onChange={e => setPassword(e.target.value)} />
          <button className="primary" disabled={busy}>
            {busy ? "Please wait..." : "Secure Login"}
          </button>
        </form>
        {message && <p className="note">{message}</p>}
      </main>
    );
  }
  return (
    <main className="inner">
      <div className="admin-heading">
        <div>
          <p className="eyebrow">TARPAYA TECH / CONTROL CENTRE</p>
          <h1>Admin Dashboard</h1>
          <p className="intro">Signed in as {session?.email}</p>
        </div>
        <button className="secondary" onClick={logout}>Log out</button>
      </div>
      <section className="admin-panel">
        <h2>Website Management</h2>
        <div className="admin-actions">
          <a className="button" href="/tarpaya-control-8f3c9b2d/content">Manage Projects & Company Info</a>
          <a className="button" href="/tarpaya-control-8f3c9b2d/reviews">Manage Customer Reviews</a>
        </div>
      </section>
      <section className="admin-panel">
        <h2>{editing ? "Edit Product" : "Add New Product"}</h2>
        <form className="admin-form" onSubmit={saveProduct}>
          <label>Product name</label>
          <input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} />
          <label>Description</label>
          <textarea rows={3} value={form.description} onChange={e => setForm({...form, description:e.target.value})} />
          <label>Price (NGN)</label>
          <input type="number" min="0" required value={form.price} onChange={e => setForm({...form, price:e.target.value})} />
          <label>Category</label>
          <input value={form.category} onChange={e => setForm({...form, category:e.target.value})} />
          <label>Stock quantity</label>
          <input type="number" min="0" step="1" required value={form.stock} onChange={e => setForm({...form, stock:e.target.value})} />
          <label>Product image (JPG, PNG or WEBP — maximum 5 MB)</label>
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImageChange} />
          {(imagePreview || existingImageUrl) && (
            <div>
              <p className="note">Image preview</p>
              <img
                src={imagePreview || existingImageUrl}
                alt="Product preview"
                style={{ width: "180px", height: "160px", objectFit: "contain", borderRadius: "12px" }}
              />
            </div>
          )}
          <div className="actions">
            <button className="primary" disabled={busy}>
              {busy ? "Saving..." : editing ? "Save Changes" : "Add Product"}
            </button>
            {editing && (
              <button type="button" className="secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
        {message && <p className="note">{message}</p>}
      </section>
      <section className="admin-panel">
        <h2>Website Management</h2>
        <div className="admin-actions">
          <a className="button" href="/tarpaya-control-8f3c9b2d/content">Manage Projects & Company Info</a>
          <a className="button" href="/tarpaya-control-8f3c9b2d/reviews">Manage Customer Reviews</a>
        </div>
      </section>
      <section className="admin-panel">
        <div className="admin-heading">
          <h2>Product Inventory</h2>
          <button className="secondary" onClick={loadProducts}>Refresh</button>
        </div>
        {products.length === 0 ? (
          <p className="note">No products in the database yet.</p>
        ) : (
          products.map(product => (
            <article className="inventory-item" key={product.id}>
              <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                {product.image_url && (
                  <img
                    src={product.image_url}
                    alt={product.name}
                    style={{ width: "65px", height: "65px", objectFit: "contain", borderRadius: "8px" }}
                  />
                )}
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.category} · ₦{Number(product.price).toLocaleString("en-NG")} · Stock: {product.stock}</p>
                </div>
              </div>
              <div className="actions">
                <button className="secondary" onClick={() => editProduct(product)}>Edit</button>
                <button className="danger" onClick={() => deleteProduct(product.id)}>Delete</button>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}

