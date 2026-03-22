import { profiles } from "../Data/profiles";
import TeamCard from "../components/TeamCard";
import "../styles/Team.css";

export default function Team() {
  return (
    <section className="team-section">
      <h1 className="team-heading">Our Team</h1>

      {/* CEO */}
      <div className="ceo-section">
        <h2 className="ceo-title">Chief Executive Officer</h2>

        <TeamCard
          username="rachana"
          {...profiles.rachana}
          isCeo
        />
      </div>

      {/* Team Members */}
      <div className="team-container">
        {Object.entries(profiles)
          .filter(([key]) => key !== "rachana")
          .map(([key, member]) => (
            <TeamCard
              key={key}
              username={key}
              {...member}
            />
          ))}
      </div>
    </section>
  );
}
