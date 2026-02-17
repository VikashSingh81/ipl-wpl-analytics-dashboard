import teams from "../data/teamsData";
import TeamCard from "../components/TeamCard";

const Home = () => {
  return (
    <div className="container">
      <h1>IPL & WPL Teams</h1>
      <div className="grid">
        {teams.map(team => (
          <TeamCard key={team.id} team={team} />
        ))}
      </div>
    </div>
  );
};

export default Home;
