import TeamCard from './TeamCard'

const TeamList = ({ teams }) => {
  return (
    <section className="team-list" aria-label="College basketball teams">
      {teams.map((team) => (
        <TeamCard
          key={team.tid}
          school={team.school}
          name={team.name}
          city={team.city}
          state={team.state}
        />
      ))}
    </section>
  )
}

export default TeamList
