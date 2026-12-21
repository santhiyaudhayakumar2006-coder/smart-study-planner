
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";
import { useAuth } from "../context/Authcontext.jsx";

function Dashboard() {
  const { user, logout } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSessions = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await apiRequest("/study");
      setSessions(data.sessions || []);
    } catch (err) {
      setError(err.message || "Unable to load study sessions.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  const today = new Date().toLocaleDateString("en-CA");

  const todaySessions = sessions.filter(
    (session) =>
      new Date(session.studyDate).toLocaleDateString("en-CA") === today
  );

  const completedSessions = todaySessions.filter(
    (session) => session.status === "Completed"
  );

  const completedMinutes = completedSessions.reduce(
    (total, session) => total + Number(session.duration || 0),
    0
  );

  const getReminderLabel = (session) => {
    if (session.status === "Completed") return "Completed";

    const studyDate = new Date(session.studyDate);
    const [hours, minutes] = session.reminderTime.split(":").map(Number);

    studyDate.setHours(hours, minutes, 0, 0);

    const now = new Date();

    if (studyDate < now) return "Overdue";
    if (studyDate <= new Date(now.getTime() + 60 * 1000)) {
      return "Due Now";
    }

    return "Upcoming";
  };

  const updateStatus = async (session) => {
    try {
      const newStatus =
        session.status === "Completed" ? "Pending" : "Completed";

      await apiRequest(`/study/${session._id}`, {
        method: "PUT",
        body: JSON.stringify({ status: newStatus }),
      });

      await loadSessions();
    } catch (err) {
      setError(err.message || "Unable to update session.");
    }
  };

  const deleteSession = async (id) => {
    if (!window.confirm("Are you sure you want to delete this session?")) {
      return;
    }

    try {
      await apiRequest(`/study/${id}`, { method: "DELETE" });
      await loadSessions();
    } catch (err) {
      setError(err.message || "Unable to delete session.");
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <Link to="/dashboard" className="dashboard-brand">
          <span className="brand-icon">S</span>
          StudyFlow
        </Link>

        <div className="header-user">
          <span>Hi, {user?.name || "Student"}</span>
          <button className="logout-button" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <section className="dashboard-content">
        <div className="dashboard-heading">
          <div>
            <p className="eyebrow">YOUR LEARNING SPACE</p>
            <h1>Study Dashboard</h1>
            <p>Plan your day. Track your progress. Reach your goals.</p>
          </div>

          <Link to="/sessions/new" className="primary-link">
            + Add Study Session
          </Link>
        </div>

        <section className="stats-grid">
          <article className="stat-card">
            <span>Today's Sessions</span>
            <strong>{todaySessions.length}</strong>
            <small>Scheduled for today</small>
          </article>

          <article className="stat-card">
            <span>Completed Sessions</span>
            <strong>{completedSessions.length}</strong>
            <small>Sessions completed today</small>
          </article>

          <article className="stat-card">
            <span>Study Time</span>
            <strong>{completedMinutes} min</strong>
            <small>Completed study minutes today</small>
          </article>
        </section>

        <section className="sessions-section">
          <div className="section-heading">
            <div>
              <h2>My Study Sessions</h2>
              <p>Manage and track your planned study sessions.</p>
            </div>
            <button className="refresh-button" onClick={loadSessions}>
              Refresh
            </button>
          </div>

          {error && <p className="form-error">{error}</p>}

          {loading ? (
            <p className="empty-state">Loading your sessions...</p>
          ) : sessions.length === 0 ? (
            <div className="empty-state">
              <h3>No study sessions yet</h3>
              <p>Create your first study session to get started.</p>
              <Link to="/sessions/new" className="primary-link">
                Create Session
              </Link>
            </div>
          ) : (
            <div className="session-list">
              {sessions.map((session) => {
                const reminder = getReminderLabel(session);

                return (
                  <article className="session-card" key={session._id}>
                    <div className="session-info">
                      <span className={`status-label ${reminder.toLowerCase().replace(" ", "-")}`}>
                        {reminder}
                      </span>

                      <h3>{session.subject}</h3>
                      <p>{session.topic}</p>

                      <div className="session-meta">
                        <span>{formatDate(session.studyDate)}</span>
                        <span>{session.reminderTime}</span>
                        <span>{session.duration} minutes</span>
                      </div>
                    </div>

                    <div className="session-actions">
                      <button
                        className="secondary-button"
                        onClick={() => updateStatus(session)}
                      >
                        {session.status === "Completed"
                          ? "Mark Pending"
                          : "Mark Completed"}
                      </button>

                      <Link
                        to={`/sessions/edit/${session._id}`}
                        className="edit-link"
                      >
                        Edit
                      </Link>

                      <button
                        className="delete-button"
                        onClick={() => deleteSession(session._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

export default Dashboard;
