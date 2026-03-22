import { useParams, Navigate } from "react-router-dom";
import { profiles } from "../data/profiles";
import SkillBar from "../components/SkillBar";
import "../styles/Profile.css";

export default function Profile() {
  const { username } = useParams();
  const profile = profiles[username];

  if (!profile) return <Navigate to="/team" replace />;

  return (
    <div className="profile-page">
      <div className="profile-header">
        <img src={profile.image} alt={profile.name} />
        <h1>{profile.name}</h1>
        <p>{profile.roles.join(" • ")}</p>
      </div>

      <section>
        <h2>{profile.subtitle}</h2>
        {profile.about?.map((t, i) => (
          <p key={i}>{t}</p>
        ))}
      </section>

      {profile.skills && (
        <section>
          <h2>Skills</h2>
          {profile.skills.map((s, i) => (
            <SkillBar key={i} {...s} />
          ))}
        </section>
      )}

      {profile.experience && (
        <section>
          <h2>Experience</h2>
          {profile.experience.map((e, i) => (
            <div key={i}>
              <h4>{e.role} – {e.company}</h4>
              <small>{e.duration}</small>
            </div>
          ))}
        </section>
      )}

      {profile.portfolio?.length > 0 && (
        <section>
          <h2>Portfolio</h2>
          <div className="portfolio-grid">
            {profile.portfolio.map((p, i) => (
              <div key={i} className="portfolio-card">
                <img src={p.image} alt={p.title} />
                <h4>{p.title}</h4>
                <p>{p.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
