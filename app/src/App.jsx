import './App.css'
import data from './CollegeBasketballTeams.json'
import Header from './components/Header'
import TeamList from './components/TeamList'

function App() {
  const teams = data.teams

  return (
    <main className="app">
      <Header />
      <TeamList teams={teams} />
    </main>
  )
}

export default App
