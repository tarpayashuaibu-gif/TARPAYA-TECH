import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { founderDefaults } from "./Founder";
import { companyDefaults } from "./Company";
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
type PageKey = "founder" | "company";
const templates: Record<PageKey, Record<string, any>> = {
  founder: founderDefaults,
  company: companyDefaults
};
function labelFor(key: string) {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, value => value.toUpperCase());
}
export default function ContentAdmin() {
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [company, setCompany] = useState<CompanyRecord[]>([]);
  const [selectedPage, setSelectedPage] = useState<PageKey>("founder");
  const [pageContent, setPageContent] = useState<Record<string, any>>({
    ...templates.founder
  });
  const [arrayDrafts, setArrayDrafts] = useState<Record<string, string>>({});
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("In development");
  const [editingId, setEditingId] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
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
  useEffect(() => {
    const saved = company.find(record => record.section === selectedPage);
    const savedContent =
      saved?.content && typeof saved.content === "object"
        ? saved.content as Record<string, any>
        : {};
    setPageContent({
      ...templates[selectedPage],
      ...savedContent
    });
    setArrayDrafts({});
  }, [selectedPage, company]);
  async function savePage(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage("Saving website page...");
    let finalContent = { ...pageContent };
    try {
      for (const [key, draft] of Object.entries(arrayDrafts)) {
        finalContent[key] = JSON.parse(draft);
      }
    } catch {
      setMessage("Please correct the JSON format in the structured content field.");
      setSaving(false);
      return;
    }
    const existing = await supabase
      .from("company_info")
      .select("id")
      .eq("section", selectedPage)
      .limit(1)
      .maybeSingle();
    if (existing.error) {
      setMessage(existing.error.message);
      setSaving(false);
      return;
    }
    const result = existing.data
      ? await supabase
          .from("company_info")
          .update({
            content: finalContent,
            updated_at: new Date().toISOString()
          })
          .eq("id", existing.data.id)
      : await supabase
          .from("company_info")
          .insert({
            section: selectedPage,
            content: finalContent
          });
    if (result.error) {
      setMessage(result.error.message);
      setSaving(false);
      return;
    }
    setMessage("Page saved successfully. Your website content is updated.");
    setSaving(false);
    await loadData();
  }
  async function saveProject(e: FormEvent<HTMLFormElement>) {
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
    padding: "11px 16px",
    border: 0,
    borderRadius: "7px",
    background: "#168bd0",
    color: "white",
    cursor: "pointer",
    fontWeight: 700
  } as const;
  if (loading) {
    return (
      <main style={{ background: "#080d13", color: "white", minHeight: "100vh", padding: "50px" }}>
        Verifying owner access...
      </main>
    );
  }
  if (!authorized) {
    return (
      <main style={{ background: "#080d13", color: "white", minHeight: "100vh", padding: "50px" }}>
        <h1>Access restricted</h1>
        <p>This area is reserved for the TARPAYA TECH owner.</p>
        <Link to="/tarpaya-control-8f3c9b2d" style={{ color: "#55baff" }}>
          Return to owner login
        </Link>
      </main>
    );
  }
  return (
    <main style={{
      background: "#080d13",
      color: "#edf4fa",
      minHeight: "100vh",
      padding: "30px 5%"
    }}>
      <div style={{ maxWidth: "1050px", margin: "auto" }}>
        <Link
          to="/tarpaya-control-8f3c9b2d"
          style={{ color: "#55baff", textDecoration: "none" }}
        >
          ← Owner Command Centre
        </Link>
        <header style={{ margin: "25px 0" }}>
          <p style={{ color: "#55baff", letterSpacing: "3px", fontSize: "12px" }}>
            TARPAYA TECH / CONTENT MANAGEMENT
          </p>
          <h1 style={{ fontSize: "32px", marginBottom: "8px" }}>
            Website Page Editor
          </h1>
          <p style={{ color: "#aebdcb" }}>
            Manage your public website content from one private workspace.
          </p>
        </header>
        {message && (
          <div style={{
            ...panel,
            borderColor: "#168bd0",
            color: "#8ed1ff"
          }}>
            {message}
          </div>
        )}
        <section style={panel}>
          <h2>Public website pages</h2>
          <p style={{ color: "#aebdcb" }}>
            Choose a page, edit its content and save your changes.
          </p>
          <label>
            Select page
            <select
              value={selectedPage}
              onChange={e => setSelectedPage(e.target.value as PageKey)}
              style={field}
            >
              <option value="founder">Founder page</option>
              <option value="company">Company page</option>
            </select>
          </label>
          <form onSubmit={savePage} style={{ display: "grid", gap: "16px", marginTop: "22px" }}>
            {Object.entries(pageContent).map(([key, value]) => {
              const isStructured = Array.isArray(value) ||
                (value !== null && typeof value === "object");
              const isLongText =
                typeof value === "string" &&
                (value.length > 100 || /text|intro|bio|journey|vision|mission|description|closing/i.test(key));
              return (
                <label key={key} style={{ display: "block" }}>
                  <strong>{labelFor(key)}</strong>
                  {isStructured ? (
                    <>
                      <textarea
                        rows={Math.min(12, Math.max(5, JSON.stringify(value, null, 2).split("\n").length))}
                        value={arrayDrafts[key] ?? JSON.stringify(value, null, 2)}
                        onChange={e =>
                          setArrayDrafts(previous => ({
                            ...previous,
                            [key]: e.target.value
                          }))
                        }
                        style={{
                          ...field,
                          fontFamily: "monospace",
                          resize: "vertical"
                        }}
                      />
                      <small style={{ color: "#8b9baa" }}>
                        Structured content: keep the JSON format valid when editing.
                      </small>
                    </>
                  ) : isLongText ? (
                    <textarea
                      rows={4}
                      value={String(value ?? "")}
                      onChange={e =>
                        setPageContent(previous => ({
                          ...previous,
                          [key]: e.target.value
                        }))
                      }
                      style={{ ...field, resize: "vertical" }}
                    />
                  ) : (
                    <input
                      value={String(value ?? "")}
                      onChange={e =>
                        setPageContent(previous => ({
                          ...previous,
                          [key]: e.target.value
                        }))
                      }
                      style={field}
                    />
                  )}
                </label>
              );
            })}
            <button type="submit" disabled={saving} style={{
              ...action,
              opacity: saving ? 0.6 : 1
            }}>
              {saving ? "Saving..." : "Save website page"}
            </button>
          </form>
        </section>
        <section style={panel}>
          <h2>{editingId ? "Edit project" : "Add a project"}</h2>
          <form onSubmit={saveProject} style={{ display: "grid", gap: "13px" }}>
            <label>
              Project title
              <input
                required
                value={title}
                onChange={e => setTitle(e.target.value)}
                style={field}
              />
            </label>
            <label>
              Description
              <textarea
                required
                rows={4}
                value={description}
                onChange={e => setDescription(e.target.value)}
                style={field}
              />
            </label>
            <label>
              Project status
              <input
                value={status}
                onChange={e => setStatus(e.target.value)}
                style={field}
              />
            </label>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button type="submit" style={action}>
                {editingId ? "Update project" : "Add project"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId("");
                    setTitle("");
                    setDescription("");
                    setStatus("In development");
                  }}
                  style={action}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>
        <section style={panel}>
          <h2>Existing projects ({projects.length})</h2>
          {projects.length === 0 && (
            <p style={{ color: "#aebdcb" }}>No projects have been added yet.</p>
          )}
          {projects.map(project => (
            <article
              key={project.id}
              style={{ borderTop: "1px solid #293a4b", padding: "15px 0" }}
            >
              <strong>{project.title}</strong>
              <p style={{ color: "#aebdcb" }}>{project.status}</p>
              <p style={{ color: "#aebdcb" }}>{project.description}</p>
              <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={() => editProject(project)} style={action}>
                  Edit
                </button>
                <button
                  onClick={() => deleteProject(project.id)}
                  style={{ ...action, background: "#8d3535" }}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
