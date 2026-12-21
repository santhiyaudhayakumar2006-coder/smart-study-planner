
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../services/api";

function SessionForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [form, setForm] = useState({
    subject: "",
    topic: "",
    studyDate: "",
    duration: "",
    reminderTime: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEditing) return;

    const loadSession = async () => {
      try {
        setLoading(true);
        const data = await apiRequest("/study");
        const session = data.sessions.find((item) => item._id === id);

        if (!session) {
          setError("Study session not found.");
          return;
        }

        setForm({
          subject: session.subject,
          topic: session.topic,
          studyDate: new Date(session.studyDate)
            .toLocaleDateString("en-CA"),
          duration: String(session.duration),
          reminderTime: session.reminderTime,
        });
      } catch (err) {
        setError(err.message || "Unable to load session.");
      } finally {
        setLoading(false);
      }
    };

    loadSession();
  }, [id, isEditing]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (Number(form.duration) < 1) {
      setError("Duration must be at least 1 minute.");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        subject: form.subject.trim(),
        topic: form.topic.trim(),
        studyDate: form.studyDate,
        duration: Number(form.duration),
        reminderTime: form.reminderTime,
      };

      if (isEditing) {
        await apiRequest(`/study/${id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      } else {
        await apiRequest("/study", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }

      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Unable to save study session.");
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEditing) {
    return <main className="form-page">Loading session...</main>;
  }

  return (
    <main className="form-page">
      <section className="session-form-card">
        <Link to="/dashboard" className="back-link">
          ← Back to Dashboard
        </Link>

        <p className="eyebrow">PLAN YOUR LEARNING</p>

        <h1>{isEditing ? "Edit Study Session" : "Add Study Session"}</h1>

        <p className="auth-subtitle">
          Organize your subjects and make time for focused learning.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            name="subject"
            placeholder="e.g. Computer Networks"
            value={form.subject}
            onChange={handleChange}
            required
          />

          <label htmlFor="topic">Topic</label>
          <input
            id="topic"
            name="topic"
            placeholder="e.g. OSI Model"
            value={form.topic}
            onChange={handleChange}
            required
          />

          <label htmlFor="studyDate">Study Date</label>
          <input
            id="studyDate"
            name="studyDate"
            type="date"
            value={form.studyDate}
            onChange={handleChange}
            required
          />

          <label htmlFor="duration">Duration (minutes)</label>
          <input
            id="duration"
            name="duration"
            type="number"
            min="1"
            placeholder="e.g. 60"
            value={form.duration}
            onChange={handleChange}
            required
          />

          <label htmlFor="reminderTime">Reminder Time</label>
          <input
            id="reminderTime"
            name="reminderTime"
            type="time"
            value={form.reminderTime}
            onChange={handleChange}
            required
          />

          {error && <p className="form-error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading
              ? "Saving..."
              : isEditing
                ? "Update Session"
                : "Save Study Session"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default SessionForm;
