import react, {useState } from 'react'
import Navbar from "./components/Navbar"
import Moviecard from './components/Moviecard'
import Searchbar from './components/searchbar'
import { use } from 'react';


function App() {
  const [allMovieData, setallMovieData ]= useState([]);
  const [searchMovie, setsearchMovie] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchMovieData = async () =>{
    try {
       setLoading(true);
       const res = await fetch(`http://www.omdbapi.com/?s=${searchMovie}&apikey=b131ffff&`);
       const data = await res.json();
       setallMovieData(data.Search);
       console.log(data.Search);
       setLoading(false);

      
    } catch (error) {

      console.log('error');
      setLoading(false);
      
    }
  }
  return (
    <div>
      <Navbar/>
      <Searchbar searchMovie = {searchMovie} setsearchMovie = {setsearchMovie} fetchMovieData = {fetchMovieData}/>
      <Moviecard allMovieData = {allMovieData} loading = {loading}/>
    </div>
  )
}

export default App