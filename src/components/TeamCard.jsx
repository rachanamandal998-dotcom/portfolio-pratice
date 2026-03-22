import { Link } from "react-router-dom";
import "../styles/TeamCard.css";

const TeamCard = ({ username, name, roles, image }) => {
  return (
    <Link to={`/team/${username}`} className="team-card">
      <img
        src={image}
        alt={name}
        loading="lazy"
        onError={(e) => (e.target.src = "/default-avatar.png")}
      />

      <h3>{name}</h3>
      <p>{roles?.[0] || "Team Member"}</p>
    </Link>
  );
};

export default TeamCard;
