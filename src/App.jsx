import { useState } from "react";
import StarRating from './StarRating';
import useMovies from "./hooks/useMovies";
import useLocalStorage from "./hooks/useLocalStorage";
import Pagination from "./components/SelectedMovies/Pagination"
import ErrorMessage from "./components/SelectedMovies/ErrorMessage"
import Loading from "./components/SelectedMovies/Loading"  
import Nav from "./components/Navbar/Nav"  
import Logo from "./components/Navbar/Logo"  
import Search from "./components/Navbar/Search"  
import NavSearchResult from "./components/Navbar/NavSearchResult"  
import Main from "./components/SelectedMovies/Main"  
import ListContainer from "./components/SelectedMovies/ListContainer"  
import MovieList from "./components/Movies/MovieList"  
import MovieDetails from "./components/Movies/MoviesDetails"
import MyListSummary from "./components/SelectedMovies/MyListSummary";
import MyMovieList from "./components/SelectedMovies/MyMovieList";
// const movie_list = [
//   {
//     Id: 769,
//     Title: "Dexter",
//     Year: "1990",
//     Poster:
//       "https://i.pinimg.com/736x/47/19/c0/4719c0d728d1b7c71bb9ec1736a5e697.jpg",
//   },
//   {
//     Id: "120",
//     Title: "Dexter: Resurrection",
//     Year: "2001",
//     Poster:
//       "https://i.pinimg.com/736x/e1/c5/23/e1c523d0bf82929b961682aaef4cb0de.jpg",
//   },
//   {
//     Id: "27205",
//     Title: "Dexter: New Blood",
//     Year: "2010",
//     Poster:
//       "https://i.pinimg.com/736x/12/ab/93/12ab93bef2ec9eb30048284f86f9c613.jpg",
//   },
//   {
//     Id: "105",
//     Title: "Dexter: Original Sin",
//     Year: "1972",
//     Poster:
//       "https://i.pinimg.com/736x/f2/f9/0f/f2f90f6ef8868fbab13868b28f2feab8.jpg",
//   },
//   {
//     Id: "119",
//     Title: "True Detective",
//     Year: "2008",
//     Poster:
//       "https://i.pinimg.com/1200x/27/7d/59/277d59347ca48b2987c1e5fdc294dea0.jpg",
//   },
//   {
//     Id: "680",
//     Title: "Supernatural",
//     Year: "1994",
//     Poster:
//       "https://i.pinimg.com/736x/d6/9a/a6/d69aa603e1acb2bac13eecd90b13cdc6.jpg",
//   },
//   {
//     Id: "11",
//     Title: "Better Call Saul",
//     Year: "1999",
//     Poster:
//       "https://i.pinimg.com/736x/d3/a2/1f/d3a21fdaac3b3abacaaa493bcbedf75a.jpg",
//   },
//   {
//     Id: "15",
//     Title: "The Walking Dead",
//     Year: "1994",
//     Poster:
//       "https://i.pinimg.com/736x/61/05/fe/6105fee8f28d5fc57615d6f718f5ca5b.jpg",
//   },
//   {
//     Id: "557",
//     Title: "Interstellar",
//     Year: "2014",
//     Poster:
//       "https://image.tmdb.org/t/p/original/dMwM1CkRk0bn6XNkMEh7TLDdUz7.jpg",
//   },
//   {
//     Id: "681",
//     Title: "The Matrix",
//     Year: "1999",
//     Poster:
//       "https://image.tmdb.org/t/p/original/mKJbR1r8ICo8OlbmM1KgBdGrV1F.jpg",
//   },
//   {
//     Id: "174",
//     Title: "Star Wars: Episode V - The Empire Strikes Back",
//     Year: "1980",
//     Poster:
//       "https://image.tmdb.org/t/p/original/c77z3JtHXnR9mlL9KO46sFzCRNe.jpg",
//   },
//   {
//     Id: "12001",
//     Title: "The Silence of the Lambs",
//     Year: "1991",
//     Poster:
//       "https://i.pinimg.com/736x/4b/29/4a/4b294a5b5de6c440a811ce3bd17be2e1.jpg",
//   },
//   {
//     Id: "500",
//     Title: "The Prestige",
//     Year: "2006",
//     Poster:
//       "https://image.tmdb.org/t/p/original/eNtb6cSZlksnFgG1Y2F9BoLXT1J.jpg",
//   },
//   {
//     Id: "545",
//     Title: "The Dark Knight Rises",
//     Year: "2012",
//     Poster:
//       "https://image.tmdb.org/t/p/original/71k11f2yBsCdVdOB5y11j0L3w4b.jpg",
//   },
//   {
//     Id: "152",
//     Title: "Schindler's List",
//     Year: "1993",
//     Poster:
//       "https://i.pinimg.com/736x/4b/29/4a/4b294a5b5de6c440a811ce3bd17be2e1.jpg",
//   },
//   {
//     Id: "108",
//     Title: "Avengers: Endgame",
//     Year: "2019",
//     Poster:
//       "https://i.pinimg.com/736x/4b/29/4a/4b294a5b5de6c440a811ce3bd17be2e1.jpg",
//   },
//   {
//     Id: "2496",
//     Title: "The Lion King",
//     Year: "1994",
//     Poster:
//       "https://i.pinimg.com/736x/4b/29/4a/4b294a5b5de6c440a811ce3bd17be2e1.jpg",
//   },
//   {
//     Id: "287",
//     Title: "Guardians of the Galaxy",
//     Year: "2014",
//     Poster:
//       "https://i.pinimg.com/736x/4b/29/4a/4b294a5b5de6c440a811ce3bd17be2e1.jpg",
//   },
//   {
//     Id: "10415",
//     Title: "Mad Max: Fury Road",
//     Year: "2015",
//     Poster:
//       "https://image.tmdb.org/t/p/original/hVvOTyRSjPb8vKFxOXj5GGmmg8r.jpg",
//   },
// ];

// const selected_movie_list = [
//   {
//     Id: 769,
//     Title: "Dexter",
//     Year: "1990",
//     Poster:
//       "https://i.pinimg.com/736x/47/19/c0/4719c0d728d1b7c71bb9ec1736a5e697.jpg",
//     duration: 122,
//     rating: 8.7,
//   },
//   {
//     Id: "120",
//     Title: "Dexter: Resurrection",
//     Year: "2001",
//     Poster:
//       "https://i.pinimg.com/736x/e1/c5/23/e1c523d0bf82929b961682aaef4cb0de.jpg",
//     duration: 123,
//     rating: 9.4,
//   },
//   {
//     Id: "27205",
//     Title: "Dexter: New Blood",
//     Year: "2010",
//     Poster:
//       "https://i.pinimg.com/736x/12/ab/93/12ab93bef2ec9eb30048284f86f9c613.jpg",
//     duration: 123,
//     rating: 8.1,
//   },
//   {
//     Id: "105",
//     Title: "Dexter: Original Sin",
//     Year: "1972",
//     Poster:
//       "https://i.pinimg.com/736x/f2/f9/0f/f2f90f6ef8868fbab13868b28f2feab8.jpg",
//     duration: 120,
//     rating: 8.2,
//   },
// ];


const api_key = "3f26d7692fa625aff275348ce4f9dd10";

export default function App() {
  const [query, setQuery ]= useState("father"); //film arama
  const [selectedMovies, setSelectedMovies] = useLocalStorage([],"selectedMovies")

  const [selectedMovie,setSelectedMovie]=useState(null)

const {movies,loading,error,currentPage,totalPages,total_results,nextPage,PreviousPage} = useMovies(query)
 
function handleSelectedMovie(id){
  setSelectedMovie(selectedMovie => id===selectedMovie ? null : id);
}
function handleUnSelectMovie(){
  setSelectedMovie(null)
}

function handleAddToList(movie) {
setSelectedMovies((selectedMovies)=>[...selectedMovies,movie]);
handleUnSelectMovie()
}

function handleDeleteFromList(id) {
  setSelectedMovies(selectedMovies=>selectedMovies.filter(m=>m.id!==id))
}



  return (
    <>
      <Nav>
        <Logo />
        <Search query={query} setQuery={setQuery}/>
        <NavSearchResult total_results={total_results} />
      </Nav>
      <Main>
        <div className="row mt-2">
          <div className="col-md-9">
            <ListContainer>
             {/* {loading ?<Loading/> : <MovieList movies={movies}   />}  */}
              {loading && <Loading/>}
              {!loading && !error && (<>{movies.length > 0 && (<><MovieList movies={movies} onSelectMovie={handleSelectedMovie} selectedMovie={selectedMovie}/> <Pagination nextPage={nextPage} PreviousPage={PreviousPage} currentPage={currentPage} totalPages={totalPages}/></>)} </>)}

              {error && <ErrorMessage message = {error}/>}
            </ListContainer>
          </div>
          <div className="col-md-3">
            <ListContainer>
              
                { selectedMovie ? (<MovieDetails selectedMovie={selectedMovie} onUnSelectMovie={handleUnSelectMovie} onAddToList={handleAddToList} selectedMovies={selectedMovies}/>  ):(<>
                  <MyListSummary selectedMovies={selectedMovies} />
                <MyMovieList selectedMovies={selectedMovies} onDeleteFromList={handleDeleteFromList} />
                </>) }

            </ListContainer>
          </div>
        </div>
      </Main>
    </>
  );
}





















// function MyMovieListContainer() {
//   const [selectedMovies, setSelectedMovies] = useState(selected_movie_list);
//   const [isOpen2, setIsOpen2] = useState(true);

//   return (
//     <div className="movie-list">
//       <button
//         className="btn btn-sm btn-outline-primary mb-2"
//         onClick={() => setIsOpen2((val) => !val)}
//       >
//         {isOpen2 ? (
//           <i className="bi bi-chevron-up"></i>
//         ) : (
//           <i className="bi bi-chevron-down"></i>
//         )}
//       </button>

//       {isOpen2 && (
//         <>
//           <MyListSummary selectedMovies={selectedMovies} />

//           <MyMovieList selectedMovies={selectedMovies} />
//         </>
//       )}
//     </div>
//   );
// }




