import { useParams, useNavigate } from "react-router-dom";
import teams from "../data/teamsData";

// import images
import rohit from "../assets/captains/rohit.png";
import dhoni from "../assets/captains/dhoni.png";
import harmanpreet from "../assets/captains/harmanpreet.png";

// mapping captain name → image
const captainImages = {
  "Rohit Sharma": rohit,
  "MS Dhoni": dhoni,
  "Harmanpreet Kaur": harmanpreet,
};

const TeamDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const team = teams.find((t) => t.id === id);

  if (!team) return <h2>Team Not Found</h2>;

  return (
    <div className="container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="details-card">
        {/* IMAGE */}
        <img
          src={captainImages[team.captain]}
          alt={team.captain}
          className="captain-img"
        />

        {/* DETAILS */}
        <div>
          <h1>{team.name}</h1>
          <p><b>Captain:</b> {team.captain}</p>
          <p><b>Titles:</b> {team.titles}</p>
        </div>
      </div>
    </div>
  );
};

export default TeamDetails;
