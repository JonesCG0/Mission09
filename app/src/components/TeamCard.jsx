const TeamCard = ({ school, name, city, state }) => {
  return (
    <article className="team-card">
      <h2>{school}</h2>
      <p>
        <strong>Mascot:</strong> {name}
      </p>
      <p>
        <strong>Location:</strong> {city}, {state}
      </p>
    </article>
  )
}

export default TeamCard
