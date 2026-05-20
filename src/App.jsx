import { useState } from 'react'
import './App.css'


// Är en (.st) film med titel, inklusive stjärnor och delete knapp - som ett list objekt.
function MovieListItem({ movie, onRemove }) {

  //Gör antal stjärnor = antal betyg
  const stars = []
  for (let i = 0; i < movie.grade; i++) {
    stars.push(<img key={i} src="/star.png" alt="Star" />)
  }


  //Return list-objektet 
  return (
  <li>
    {movie.title} {stars}
    <button onClick={() => onRemove(movie.id)}>
      <img src="/delete.png" alt="Ta bort film" />
    </button>
  </li>
  )
}

// Lista som en <ul> med MovieListItem(s)
function MovieUnorderedList({ movies, onRemove }) {
  return (
    <ul>
      { movies.map(movie => (
        <MovieListItem key={movie.id} movie={movie} onRemove={onRemove} />
         ) 
        ) 
      }
    </ul>
  )
}


function AddMovieForm({ onAdd }) {
  //1. Lägg till en "useState" för grade 
  const [title, setTitle] = useState('')
  const [gradeStr, setGrade] = useState('')

  //2. Kolla så variablerna inte är tomma.
  function handleSubmit() {
  if (title === '') { alert('Din titel är tom! Det får den inte va!')
    return
  }
  if (gradeStr === '') { alert('Ditt betyg är tomt! Det får det inte va!')
    return
  }
  //3. Om alla är OK -> Konvertera till string till Int ->
  // -> Skicka till "App"
  const grade = parseInt(gradeStr)
  onAdd({ title, grade })

  //5. Nolla formuläret 
  setGrade('')
  setTitle('')
  }


  return (
    <form>
      <label>Titel:
        <input 
          type="text" 
          value={title} 
          onChange={e => setTitle(e.target.value)} 
          placeholder="Titel ska in här" 
        />
      </label>

      <label>Betyg:
        <select value={gradeStr} onChange={e => setGrade(e.target.value)}>
          <option value="">Betyg...</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>
      </label>

      <button type="button" onClick={() => handleSubmit()}>Spara film</button>
    </form>
  )


}


function App() {

  const [movies, setMovies] = useState([])

  //Ger listitems unika id
  const [nextId, setNextId] = useState(1)
  
  //Lägger till ny film i lista
  function addMovie(movie) {
    //"Spread" movie
    const newMovie = { ...movie, id: nextId }
    setMovies([...movies, newMovie])
    setNextId(nextId + 1)
  }

  //Tar bor film enl. Id 
  function removeMovie(id) {
    setMovies(movies.filter(movie => movie.id !== id))
  }

  const [sortBy, setSortBy] = useState(null)
  //Sotera listorna
  const sortedMovies = [...movies].sort((a, b) => {
    if (sortBy === 'alpha') return a.title.localeCompare(b.title)
    if (sortBy === 'grade') return b.grade - a.grade
    return 0
  })

  return (
  <div>
    <h1>Filmlista</h1>

    <AddMovieForm onAdd={addMovie} />

    <MovieUnorderedList movies={sortedMovies} onRemove={removeMovie} />

    <button onClick={() => setSortBy('alpha')}>Sortera i bokstavsordning</button>
    <button onClick={() => setSortBy('grade')}>Sortera på betyg</button>
  </div>
)
  


}

export default App