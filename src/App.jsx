import { useEffect, useState } from 'react'

export default function App() {
  const [pokemon, setPokemon] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=20')
      .then(res => res.json())
      .then(data => {
        setPokemon(data.results)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching Pokemon:', err)
        setLoading(false)
      })
  }, [])

  return (
    <div className="container">
      <h1>Pokédex</h1>
      {loading ? (
        <p>Loading Pokémon...</p>
      ) : (
        <ul className="pokemon-list">
          {pokemon.map((p) => (
            <li key={p.name}>{p.name}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
