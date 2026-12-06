import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
type Project = {
  id: string;
  title: string;
  description: string;
  status: string;
  image_url: string | null;
};
type CompanyRecord = {
  id: string;
  section: string;
  content: unknown;
};
export default function ContentAdmin() {
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [company, setCompany] = useState<CompanyRecord[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("In development");
  const [section, setSection] = useState("");
  const [content, setContent] = useState("{}");
  const [editingId, setEditingId] = useState("");
  const [message, setMessage] = useState("");
  async function loadData() {
    setLoading(true);
    const { data: authData } = await supabase.auth.getUser();
    if (!authData.user) {
      setAuthorized(false);
      setLoading(false);
      return;
    }
    const { data: admin } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", authData.user.id)
      .maybeSingle();
    if (!admin) {
      setAuthorized(false);
      setLoading(false);
      return;
    }
    setAuthorized(true);
    const [projectResult, companyResult] = await Promise.all([
      supabase.from("projects").select("*").order("created_at", { ascending: false }),
      supabase.from("company_info").select("*").order("section")
    ]);
    if (projectResult.error) setMessage(projectResult.error.message);
    else setProjects((projectResult.data || []) as Project[]);
    if (companyResult.error) setMessage(companyResult.error.message);
    else setCompany((companyResult.data || []) as CompanyRecord[]);
    setLoading(false);
  }
  useEffect(() => {
    loadData();
  }, []);
  async function saveProject(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("Saving project...");
    const values = { title, description, status };
    const result = editingId
      ? await supabase.from("projects").update(values).eq("id", editingId)
      : await supabase.from("projects").insert(values);
    if (result.error) {
      setMessage(result.error.message);
      return;
    }
    setTitle("");
    setDescription("");
    setStatus("In development");
    setEditingId("");
    setMessage("Project saved successfully.");
    await loadData();
  }
  function editProject(project: Project) {
    setEditingId(project.id);
    setTitle(project.title);
    setDescription(project.description || "");
    setStatus(project.status || "In development");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function deleteProject(id: string) {
    if (!window.confirm("Delete this project permanently?")) return;
    const { error } = await supabase.from("projects").delete().eq("id", id);
    setMessage(error ? error.message : "Project deleted.");
    if (!error) await loadData();
  }
  function editCompany(record: CompanyRecord) {
    setEditingId("company:" + record.id);
    setSection(record.section);
    setContent(JSON.stringify(record.content, null, 2));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function saveCompany(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch {
      setMessage("The company content must be valid JSON.");
      return;
    }
    setMessage("Saving company information...");
    const recordId = editingId.startsWith("company:")
      ? editingId.slice(8)
      : "";
    const result = recordId
      ? await supabase.from("company_info")
          .update({ section, content: parsed, updated_at: new Date().toISOString() })
          .eq("id", recordId)
      : await supabase.from("company_info")
          .insert({ section, content: parsed });
    if (result.error) {
      setMessage(result.error.message);
      return;
    }
    setSection("");
    setContent("{}");
    setEditingId("");
    setMessage("Company information saved.");
    await loadData();
  }
  const panel = {
    background: "#111923",
    border: "1px solid #293a4b",
    borderRadius: "13px",
    padding: "20px",
    marginBottom: "20px"
  } as const;
  const field = {
    width: "100%",
    boxSizing: "border-box" as const,
    padding: "12px",
    background: "#080d13",
    border: "1px solid #34495c",
    borderRadius: "8px",
    color: "white",
    marginTop: "7px"
  };
  const action = {
    padding: "10px 15px",
    border: 0,
    borderRadius: "7px",
    background: "#168bd0",
    color: "white",
    cursor: "pointer",
    fontWeight: 700
  } as const;
  return (
    <main style={{ background: "#080d13", color: "#edf4fa", minHeight: "100vh", padding: "30px 5%" }}>
      <div style={{ maxWidth: "1050px", margin: "auto" }}>
        <Link to="/admin" style={{ color: "#55baff", textDecoration: "none" }}>← Back to Admin</Link>
        <h1 style={{ fontSize: "34px" }}>TARPAYA TECH Content Manager</h1>
        <p style={{ color: "#aebdcb" }}>Manage your projects and company information.</p>
        {message && <p style={{ color: "#75caff" }}>{message}</p>}
        {loading ? <p>Loading...</p> : !authorized ? (
          <section style={panel}>
            <h2>Administrator access required</h2>
            <Link to="/admin" style={{ color: "#55baff" }}>Sign in to Admin</Link>
          </section>
        ) : (
          <>
            <section style={panel}>
              <h2>{editingId && !editingId.startsWith("company:") ? "Edit project" : "Add a project"}</h2>
              <form onSubmit={saveProject} style={{ display: "grid", gap: "13px" }}>
                <label>Project title
                  <input required value={title} onChange={e => setTitle(e.target.value)} style={field} />
                </label>
                <label>Description
                  <textarea required rows={4} value={description} onChange={e => setDescription(e.target.value)} style={field} />
                </label>
                <label>Project status
                  <select value={status} onChange={e => setStatus(e.target.value)} style={field}>
                    <option>In development</option>
                    <option>Research</option>
                    <option>Concept</option>
                    <option>Prototype</option>
                    <option>Completed</option>
                  </select>
                </label>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <button type="submit" style={action}>{editingId && !editingId.startsWith("company:") ? "Update project" : "Add project"}</button>
                  {editingId && !editingId.startsWith("company:") && (
                    <button type="button" onClick={() => { setEditingId(""); setTitle(""); setDescription(""); }} style={action}>Cancel</button>
                  )}
                </div>
              </form>
            </section>
            <section style={panel}>
              <h2>Existing projects ({projects.length})</h2>
              {projects.map(project => (
                <article key={project.id} style={{ borderTop: "1px solid #293a4b", padding: "15px 0" }}>
                  <strong>{project.title}</strong>
                  <p style={{ color: "#aebdcb" }}>{project.status}</p>
                  <p style={{ color: "#aebdcb" }}>{project.description}</p>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button onClick={() => editProject(project)} style={action}>Edit</button>
                    <button onClick={() => deleteProject(project.id)} style={{ ...action, background: "#8d3535" }}>Delete</button>
                  </div>
                </article>
              ))}
            </section>
            <section style={panel}>
              <h2>{editingId.startsWith("company:") ? "Edit company information" : "Add company information"}</h2>
              <form onSubmit={saveCompany} style={{ display: "grid", gap: "13px" }}>
                <label>Section name
                  <input required value={section} onChange={e => setSection(e.target.value)} placeholder="mission, vision, about..." style={field} />
                </label>
                <label>Content (JSON format)
                  <textarea required rows={8} value={content} onChange={e => setContent(e.target.value)} style={{ ...field, fontFamily: "monospace" }} />
                </label>
                <button type="submit" style={action}>Save company information</button>
                {editingId.startsWith("company:") && (
                  <button type="button" onClick={() => { setEditingId(""); setSection(""); setContent("{}"); }} style={action}>Cancel editing</button>
                )}
              </form>
            </section>
            <section style={panel}>
              <h2>Company information records ({company.length})</h2>
              {company.map(record => (
                <article key={record.id} style={{ borderTop: "1px solid #293a4b", padding: "14px 0" }}>
                  <strong>{record.section}</strong>
                  <pre style={{ whiteSpace: "pre-wrap", color: "#aebdcb", overflowWrap: "anywhere" }}>
                    {JSON.stringify(record.content, null, 2)}
                  </pre>
                  <button onClick={() => editCompany(record)} style={action}>Edit record</button>
                </article>
              ))}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
