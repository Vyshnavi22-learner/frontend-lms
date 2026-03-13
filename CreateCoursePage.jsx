import { useState, useRef } from "react";
import { SideBar } from "../components/shared";
import { useCourses } from "../context/CourseContext"; // ← import context

const CATS = ["Programming", "Design", "Business", "Marketing", "Data Science", "Music"];
const LEVELS = ["Beginner", "Intermediate", "Advanced"];

function CreateCoursePage({ navigate }) {
  const { addCourse } = useCourses(); // ← get addCourse from context

  const [form, setForm] = useState({ title: "", description: "", category: "", level: "Beginner" });
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const update = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }));

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setImagePreview("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.title || !form.description || !form.category) {
      setError("All fields are required.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));

    // ✅ This instantly adds course to CourseListPage via shared context
    addCourse({
      title: form.title,
      description: form.description,
      category: form.category,
      level: form.level,
      image: imagePreview || null,
      instructor: "Instructor", // replace with auth user
    });

    setLoading(false);
    setSuccess(true);
    setForm({ title: "", description: "", category: "", level: "Beginner" });
    clearImage();
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", paddingTop: 68 }}>
      <SideBar user={{ role: "INSTRUCTOR", name: "Instructor" }} active="/instructor/create-course" navigate={navigate} />

      <div style={{ flex: 1, padding: "40px 48px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24, fontSize: 14 }}>
          <button onClick={() => navigate("/instructor/dashboard")} style={{ background: "none", border: "none", color: "#6C63FF", cursor: "pointer", fontWeight: 600 }}>Dashboard</button>
          <span style={{ color: "#cbd5e0" }}>/</span>
          <span style={{ color: "#94a3b8" }}>Create Course</span>
        </div>

        <h1 style={{ fontSize: 30, fontWeight: 800, color: "#1a1a2e", marginBottom: 8, letterSpacing: "-0.5px" }}>Create a New Course</h1>
        <p style={{ color: "#94a3b8", fontSize: 15, marginBottom: 40 }}>
          Published courses appear <strong style={{ color: "#6C63FF" }}>instantly</strong> in Browse Courses.
        </p>

        <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
          <div style={{ flex: 1, background: "#fff", borderRadius: 20, padding: 36, boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>

            {/* Success banner */}
            {success && (
              <div style={{ background: "#f0fdf4", border: "1.5px solid #bbf7d0", borderRadius: 14, padding: "18px 20px", marginBottom: 24, display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ fontSize: 24 }}>🎉</span>
                <div>
                  <div style={{ fontWeight: 700, color: "#15803d", fontSize: 15, marginBottom: 4 }}>
                    Course published! It's now live in Browse Courses.
                  </div>
                  <button
                    onClick={() => navigate("/courses")}
                    style={{ background: "none", border: "none", color: "#15803d", fontWeight: 600, cursor: "pointer", fontSize: 13, padding: 0 }}
                  >
                    View in Browse Courses →
                  </button>
                </div>
              </div>
            )}

            {error && (
              <div style={{ background: "#fff5f5", border: "1px solid #feb2b2", color: "#c53030", borderRadius: 10, padding: "12px 16px", fontSize: 14, marginBottom: 20 }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 22 }}>

              {/* Thumbnail */}
              <div>
                <label style={{ fontSize: 13, fontWeight: 700, color: "#4a5568", display: "block", marginBottom: 8 }}>Course Thumbnail</label>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    border: imagePreview ? "1.5px solid #e2e8f0" : "2px dashed #c4b5fd",
                    borderRadius: 12, cursor: "pointer", position: "relative",
                    overflow: "hidden", minHeight: 140,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: imagePreview ? "transparent" : "#fafbff",
                  }}
                >
                  <input
                    ref={fileInputRef} type="file" accept="image/*"
                    style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer", width: "100%", height: "100%" }}
                    onChange={handleImageChange}
                    onClick={(e) => e.stopPropagation()}
                  />
                  {imagePreview
                    ? <img src={imagePreview} alt="Thumbnail" style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 10, display: "block" }} />
                    : (
                      <div style={{ textAlign: "center", pointerEvents: "none" }}>
                        <div style={{ fontSize: 32, marginBottom: 8 }}>🖼️</div>
                        <div style={{ fontSize: 14, color: "#6C63FF", fontWeight: 600 }}>Click to upload</div>
                        <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 4 }}>PNG · JPG · WEBP</div>
                      </div>
                    )
                  }
                </div>
                {imagePreview && (
                  <button type="button" onClick={clearImage} style={{ background: "none", border: "none", color: "#ef4444", fontSize: 12, cursor: "pointer", marginTop: 6, padding: 0 }}>
                    ✕ Remove image
                  </button>
                )}
              </div>

              {/* Title */}
              <div>
                <label style={{ fontSize: 13, fontWeight: 700, color: "#4a5568", display: "block", marginBottom: 8 }}>Course Title *</label>
                <input
                  value={form.title} onChange={update("title")} placeholder="e.g. Complete Python Bootcamp" maxLength={120}
                  style={{ width: "100%", padding: "13px 16px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 15, color: "#1a1a2e", background: "#fafafa" }}
                />
                <div style={{ textAlign: "right", fontSize: 12, color: "#94a3b8", marginTop: 4 }}>{form.title.length}/120</div>
              </div>

              {/* Category + Level row */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 700, color: "#4a5568", display: "block", marginBottom: 8 }}>Category *</label>
                  <select
                    value={form.category} onChange={update("category")}
                    style={{ width: "100%", padding: "13px 16px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 15, color: form.category ? "#1a1a2e" : "#94a3b8", background: "#fafafa", appearance: "none", cursor: "pointer" }}
                  >
                    <option value="">— Select —</option>
                    {CATS.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 700, color: "#4a5568", display: "block", marginBottom: 8 }}>Level</label>
                  <select
                    value={form.level} onChange={update("level")}
                    style={{ width: "100%", padding: "13px 16px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 15, color: "#1a1a2e", background: "#fafafa", appearance: "none", cursor: "pointer" }}
                  >
                    {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label style={{ fontSize: 13, fontWeight: 700, color: "#4a5568", display: "block", marginBottom: 8 }}>Description *</label>
                <textarea
                  value={form.description} onChange={update("description")} rows={6} maxLength={1000}
                  placeholder="What will students learn? Who is it for?"
                  style={{ width: "100%", padding: "13px 16px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 15, color: "#1a1a2e", background: "#fafafa", resize: "vertical", fontFamily: "inherit", lineHeight: 1.7 }}
                />
                <div style={{ textAlign: "right", fontSize: 12, color: "#94a3b8", marginTop: 4 }}>{form.description.length}/1000</div>
              </div>

              <button
                type="submit" disabled={loading}
                style={{
                  padding: "15px", background: loading ? "#c4c4f0" : "linear-gradient(135deg,#6C63FF,#4f46e5)",
                  color: "#fff", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700,
                  cursor: loading ? "not-allowed" : "pointer",
                  boxShadow: loading ? "none" : "0 4px 16px rgba(108,99,255,0.3)",
                }}
              >
                {loading ? "Publishing…" : "Publish Course"}
              </button>
            </form>
          </div>

          {/* Tips */}
          <div style={{ width: 260, background: "#fff", borderRadius: 20, padding: 28, boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1a1a2e", marginBottom: 18 }}>💡 Tips</h3>
            {[
              ["Thumbnail", "Courses with images get 3× more clicks."],
              ["Clear title", "Use keywords students search for."],
              ["Description", "Explain what they'll learn and who it's for."],
              ["Level", "Helps students find courses that match their skill."],
              ["Instant publish", "Appears in Browse Courses immediately."],
            ].map(([t, b]) => (
              <div key={t} style={{ marginBottom: 14, paddingBottom: 14, borderBottom: "1px solid #f0f4f8" }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#4a5568", marginBottom: 3 }}>{t}</div>
                <div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.5 }}>{b}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateCoursePage;
