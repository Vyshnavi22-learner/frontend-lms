import { useState } from "react";

function LessonViewerPage({ courseId, course, navigate, onUpdateProgress }) {
  const [activeLesson, setActiveLesson] = useState(0);
  const [completed, setCompleted] = useState({});

  if (!course) {
    return (
      <div style={{ paddingTop: 120, textAlign: "center", fontFamily: "'Sora',sans-serif" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
        <p style={{ color: "#94a3b8", fontSize: 16, marginBottom: 20 }}>Please enroll in this course first.</p>
        <button onClick={() => navigate("/courses")} style={{ padding: "12px 28px", background: "linear-gradient(135deg,#6C63FF,#4f46e5)", color: "#fff", border: "none", borderRadius: 10, fontWeight: 700, cursor: "pointer" }}>Browse Courses</button>
      </div>
    );
  }

  const lessons = course.lessons || [];

  if (lessons.length === 0) {
    return (
      <div style={{ paddingTop: 120, textAlign: "center", fontFamily: "'Sora',sans-serif" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>📭</div>
        <p style={{ color: "#94a3b8", fontSize: 16, marginBottom: 8 }}>No lessons have been added yet.</p>
        <p style={{ color: "#cbd5e0", fontSize: 14, marginBottom: 24 }}>Check back soon — the instructor is still building this course.</p>
        <button onClick={() => navigate("/my-courses")} style={{ padding: "12px 28px", background: "linear-gradient(135deg,#6C63FF,#4f46e5)", color: "#fff", border: "none", borderRadius: 10, fontWeight: 700, cursor: "pointer" }}>← My Courses</button>
      </div>
    );
  }

  const lesson = lessons[activeLesson];
  const completedCount = Object.values(completed).filter(Boolean).length;
  const allDone = completedCount === lessons.length;

  const markComplete = (idx) => {
    const newCompleted = { ...completed, [idx]: true };
    setCompleted(newCompleted);
    const allFinished = Object.values(newCompleted).filter(Boolean).length === lessons.length;
    if (allFinished) onUpdateProgress(courseId, "COMPLETED");
    else onUpdateProgress(courseId, "IN_PROGRESS");
  };

  const goNext = () => {
    markComplete(activeLesson);
    if (activeLesson < lessons.length - 1) setActiveLesson(activeLesson + 1);
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", paddingTop: 68, fontFamily: "'Sora',sans-serif", background: "#f8f9fe" }}>
      {/* Left sidebar — lesson list */}
      <div style={{ width: 300, background: "#fff", borderRight: "1px solid #e8ecf4", display: "flex", flexDirection: "column", position: "sticky", top: 68, height: "calc(100vh - 68px)", overflowY: "auto", flexShrink: 0 }}>
        {/* Course header */}
        <div style={{ padding: "20px 20px 16px", borderBottom: "1px solid #f0f4f8" }}>
          <button onClick={() => navigate("/my-courses")} style={{ background: "none", border: "none", color: "#6C63FF", fontWeight: 600, fontSize: 13, cursor: "pointer", marginBottom: 12, padding: 0 }}>← My Courses</button>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: course.coverColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{course.emoji}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1a1a2e", lineHeight: 1.3 }}>{course.title}</div>
              <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>{completedCount}/{lessons.length} completed</div>
            </div>
          </div>
          {/* Overall progress */}
          <div style={{ marginTop: 12 }}>
            <div style={{ height: 5, borderRadius: 100, background: "#f0f4f8", overflow: "hidden" }}>
              <div style={{ width: `${(completedCount / lessons.length) * 100}%`, height: "100%", background: "linear-gradient(90deg,#6C63FF,#a78bfa)", borderRadius: 100, transition: "width 0.4s" }} />
            </div>
          </div>
        </div>

        {/* Lesson list */}
        <div style={{ flex: 1, padding: "12px 12px" }}>
          {lessons.map((l, i) => {
            const isActive = i === activeLesson;
            const isDone = completed[i];
            return (
              <button key={l.id} onClick={() => setActiveLesson(i)}
                style={{ display: "flex", alignItems: "flex-start", gap: 12, width: "100%", padding: "12px 12px", borderRadius: 12, border: "none", background: isActive ? "#f0efff" : "transparent", cursor: "pointer", textAlign: "left", marginBottom: 2, transition: "background 0.15s" }}>
                {/* Status dot */}
                <div style={{ width: 26, height: 26, borderRadius: "50%", background: isDone ? "#22c55e" : isActive ? "#6C63FF" : "#e2e8f0", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>
                  {isDone ? "✓" : l.orderNumber}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: isActive ? 700 : 500, color: isActive ? "#6C63FF" : isDone ? "#15803d" : "#4a5568", lineHeight: 1.4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.title}</div>
                  {l.duration && <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>⏱ {l.duration}</div>}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "40px 40px 80px" }}>
          {/* Lesson header */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <span style={{ background: "#f0efff", color: "#6C63FF", fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 100 }}>Lesson {lesson.orderNumber}</span>
              {lesson.duration && <span style={{ background: "#f8f9fe", color: "#94a3b8", fontSize: 12, padding: "4px 12px", borderRadius: 100, border: "1px solid #e2e8f0" }}>⏱ {lesson.duration}</span>}
              {completed[activeLesson] && <span style={{ background: "#f0fdf4", color: "#15803d", fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 100 }}>✓ Completed</span>}
            </div>
            <h1 style={{ fontSize: 32, fontWeight: 800, color: "#1a1a2e", letterSpacing: "-0.5px", lineHeight: 1.3, marginBottom: 0 }}>{lesson.title}</h1>
          </div>

          {/* Content card */}
          <div style={{ background: "#fff", borderRadius: 20, padding: "36px 40px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", border: "1px solid #f0f4f8", marginBottom: 28 }}>
            <div style={{ fontSize: 15, color: "#374151", lineHeight: 1.9, whiteSpace: "pre-wrap" }}>{lesson.content}</div>
          </div>

          {/* Key Takeaways box */}
          <div style={{ background: "linear-gradient(135deg,#f0efff,#e8e6ff)", border: "1px solid #c4b5fd", borderRadius: 16, padding: "22px 28px", marginBottom: 28 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#6C63FF", marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.5 }}>📌 Key Takeaways</div>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
              {["Understand the core concept introduced in this lesson", "Practice the examples shown with your own variations", "Complete the exercise before moving to the next lesson"].map((t, i) => (
                <li key={i} style={{ display: "flex", gap: 10, fontSize: 14, color: "#4a5568" }}>
                  <span style={{ color: "#6C63FF", fontWeight: 700 }}>→</span> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
            <button onClick={() => { if (activeLesson > 0) setActiveLesson(activeLesson - 1); }}
              disabled={activeLesson === 0}
              style={{ padding: "13px 24px", border: "1.5px solid #e2e8f0", borderRadius: 12, background: "#fff", color: activeLesson === 0 ? "#cbd5e0" : "#4a5568", fontSize: 14, fontWeight: 600, cursor: activeLesson === 0 ? "not-allowed" : "pointer" }}>
              ← Previous
            </button>

            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 13, color: "#94a3b8" }}>{activeLesson + 1} of {lessons.length}</div>
            </div>

            {activeLesson < lessons.length - 1 ? (
              <button onClick={goNext}
                style={{ padding: "13px 28px", background: "linear-gradient(135deg,#6C63FF,#4f46e5)", color: "#fff", border: "none", borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 14px rgba(108,99,255,0.3)" }}>
                {completed[activeLesson] ? "Next Lesson →" : "Complete & Continue →"}
              </button>
            ) : (
              <button onClick={() => { markComplete(activeLesson); }}
                style={{ padding: "13px 28px", background: allDone ? "linear-gradient(135deg,#22c55e,#16a34a)" : "linear-gradient(135deg,#6C63FF,#4f46e5)", color: "#fff", border: "none", borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 14px rgba(108,99,255,0.3)" }}>
                {allDone ? "🏆 Course Complete!" : "✓ Finish Course"}
              </button>
            )}
          </div>

          {/* Completion celebration */}
          {allDone && (
            <div style={{ marginTop: 36, background: "linear-gradient(135deg,#0f0c29,#1a1048)", borderRadius: 20, padding: "36px 36px", textAlign: "center" }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>🏆</div>
              <h2 style={{ color: "#fff", fontSize: 24, fontWeight: 800, marginBottom: 10 }}>Congratulations!</h2>
              <p style={{ color: "#94a3b8", fontSize: 15, marginBottom: 24 }}>You've completed <strong style={{ color: "#a78bfa" }}>{course.title}</strong>. Your certificate is ready.</p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
                <button onClick={() => navigate("/my-courses")} style={{ padding: "12px 28px", background: "linear-gradient(135deg,#6C63FF,#4f46e5)", color: "#fff", border: "none", borderRadius: 10, fontWeight: 700, cursor: "pointer" }}>View Certificate</button>
                <button onClick={() => navigate("/courses")} style={{ padding: "12px 28px", background: "rgba(255,255,255,0.08)", color: "#fff", border: "1.5px solid rgba(255,255,255,0.2)", borderRadius: 10, fontWeight: 600, cursor: "pointer" }}>Browse More Courses</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LessonViewerPage;