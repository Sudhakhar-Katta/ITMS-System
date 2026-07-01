import { Activity, Camera, ShieldAlert } from "lucide-react";
import "../styles/dashboard.css";

export default function Dashboard() {
  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">Integrated Transportation Monitoring</p>
          <h1>ITMS Safety Dashboard</h1>
        </div>
        <div className="status-pill">
          <Activity size={16} />
          System Ready
        </div>
      </header>

      <section className="dashboard-grid">
        <article className="panel camera-panel">
          <div className="panel-title">
            <Camera size={18} />
            Front Camera
          </div>
          <div className="feed-placeholder">Road scene feed</div>
        </article>

        <article className="panel camera-panel">
          <div className="panel-title">
            <Camera size={18} />
            Cabin Camera
          </div>
          <div className="feed-placeholder">Driver monitoring feed</div>
        </article>

        <article className="panel risk-panel">
          <div className="panel-title">
            <ShieldAlert size={18} />
            Risk State
          </div>
          <strong>Nominal</strong>
          <span>No active alerts</span>
        </article>
      </section>
    </main>
  );
}
