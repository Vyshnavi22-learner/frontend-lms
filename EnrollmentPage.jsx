import { useState } from "react";
import { MOCK_COURSES } from "../data/mockData";

function EnrollmentPage({ courseId, user, onEnroll, enrolled, navigate }) {
  const course = MOCK_COURSES.find(c => c.id === courseId);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(enrolled);

  if (!course) return <div style={{ paddingTop: 140, textAlign: "center" }}><p style={{ color: "#94a3b8" }}>Course not found.</p><button onClick={() => navigate("/courses")} style={{ marginTop: 16, color: "#6C63FF", background: "none", border: "none", cursor: "pointer", fontSize: 15, fontWeight: 700 }}>← Browse Courses</button></div>;

  const handleEnroll = async () => {
    if (!user) { navigate("/login"); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    onEnroll(courseId);
    setDone(true);
    setLoading(false);
  };

  const mockLessons = Array.from({ length: course.lessonCount > 6 ? 6 : course.lessonCount }, (_, i) => ({ id: i + 1, title: `Lesson ${i + 1}: ${["Introduction & Setup", "Core Fundamentals", "Building Projects", "Advanced Patterns", "Testing & Debugging", "Deployment & Beyond"][i]}`, orderNumber: i + 1 }));

  return (
    <div style={{ paddingTop: 68, minHeight: "100vh", background: "#f8f9fe" }}>
      <div style={{ background: "#fff", borderBottom: "1px solid #e8ecf4", padding: "16px 28px" }}>
        <button onClick={() => navigate("/courses")} style={{ background: "none", border: "none", color: "#6C63FF", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>← Back to Courses</button>
      </div>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 28px", display: "flex", gap: 44, alignItems: "flex-start", flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 300 }}>
          <div style={{ height: 260, borderRadius: 24, background: course.coverColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 84, marginBottom: 32 }}>{course.emoji}</div>
          <span style={{ padding: "5px 14px", borderRadius: 100, background: "#f0efff", color: "#6C63FF", fontSize: 12, fontWeight: 700 }}>{course.category}</span>
          <h1 style={{ fontSize: 34, fontWeight: 800, color: "#1a1a2e", marginTop: 16, marginBottom: 16, lineHeight: 1.3, letterSpacing: "-0.5px" }}>{course.title}</h1>
          <p style={{ fontSize: 16, color: "#64748b", lineHeight: 1.8, marginBottom: 32 }}>{course.description}</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 36 }}>
            {[["👨‍🏫", "Instructor", course.instructorName], ["📖", "Lessons", `${course.lessonCount} lessons`], ["👥", "Students", `${course.enrolledCount.toLocaleString()} enrolled`], ["⭐", "Rating", `${course.rating} / 5.0`]].map(([icon, label, val]) => (
              <div key={label} style={{ background: "#fff", borderRadius: 14, padding: "14px 16px", display: "flex", gap: 12, alignItems: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                <span style={{ fontSize: 22 }}>{icon}</span>
                <div>
                  <div style={{ fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a2e", marginTop: 2 }}>{val}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ background: "#fff", borderRadius: 18, padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: "#1a1a2e", marginBottom: 16 }}>Course Curriculum</h3>
            {mockLessons.map((l, i) => (
              <div key={i} style={{ display: "flex", gap: 14, alignItems: "center", padding: "12px 0", borderBottom: i < mockLessons.length - 1 ? "1px solid #f0f4f8" : "none" }}>
                <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#f0efff", color: "#6C63FF", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{l.orderNumber}</div>
                <span style={{ fontSize: 14, color: "#4a5568" }}>{l.title}</span>
              </div>
            ))}
            {course.lessonCount > 6 && <p style={{ color: "#94a3b8", fontSize: 13, marginTop: 14 }}>+ {course.lessonCount - 6} more lessons after enrolling</p>}
          </div>
        </div>

        <div style={{ width: 340, position: "sticky", top: 90 }}>
          <div style={{ background: "#fff", borderRadius: 24, padding: "36px 30px", boxShadow: "0 16px 48px rgba(108,99,255,0.12)", border: "1px solid #f0f4f8" }}>
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 38, fontWeight: 800, color: "#1a1a2e" }}>Free</div>
              <div style={{ fontSize: 13, color: "#94a3b8" }}>No credit card needed</div>
            </div>
            {done ? (
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: "#1a1a2e", marginBottom: 8 }}>You're enrolled!</div>
                <p style={{ color: "#64748b", fontSize: 14, marginBottom: 20 }}>Head to your dashboard to start learning.</p>
                <button onClick={() => navigate("/my-courses")} style={{ width: "100%", padding: "14px", background: "linear-gradient(135deg,#6C63FF,#4f46e5)", color: "#fff", border: "none", borderRadius: 12, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Go to My Courses →</button>
              </div>
            ) : (
              <button onClick={handleEnroll} disabled={loading}
                style={{ width: "100%", padding: "16px", background: loading ? "#c4c4f0" : "linear-gradient(135deg,#6C63FF,#4f46e5)", color: "#fff", border: "none", borderRadius: 12, fontWeight: 700, fontSize: 16, cursor: loading ? "not-allowed" : "pointer", marginBottom: 16, boxShadow: loading ? "none" : "0 4px 16px rgba(108,99,255,0.3)", transition: "all 0.2s" }}>
                {loading ? "Enrolling…" : "Enroll Now — Free"}
              </button>
            )}
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10, borderTop: "1px solid #f0f4f8", paddingTop: 20, marginTop: 8 }}>
              {["Full course access", "Progress tracking", "Completion certificate", "Lifetime access"].map(p => (
                <li key={p} style={{ display: "flex", gap: 10, fontSize: 14, color: "#4a5568" }}>
                  <span style={{ color: "#6C63FF", fontWeight: 700 }}>✓</span> {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EnrollmentPage;