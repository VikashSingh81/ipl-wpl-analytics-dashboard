import { useNavigate } from "react-router-dom";

const TeamCard = ({ team }) => {
  const navigate = useNavigate();

  return (
    <div
      className={`team-card ${team.type}`}
      onClick={() => navigate(`/team/${team.id}`)}
    >
      <h2>{team.name}</h2>
      <p>🏆 Titles: {team.titles}</p>
      <p>👤 Captain: {team.captain}</p>
    </div>
  );
};

export default TeamCard;
