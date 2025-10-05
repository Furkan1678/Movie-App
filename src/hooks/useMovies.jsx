import { Children, useEffect, useState } from "react";

const api_key = "3f26d7692fa625aff275348ce4f9dd10";

export default function useMovies(query) {
      const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false)
  const [error,setError] = useState("")
    const [currentPage ,setCurrentPage]=useState(1)
    const [totalPages ,setTotalPages]=useState(0)
    const [total_results, setTotalResults] = useState(0)

        function nextPage() {
      setCurrentPage(currentPage + 1)
    }

    function PreviousPage() {
      setCurrentPage(currentPage - 1)
    }
     useEffect(function(){
    const controller = new AbortController();
    const signal = controller.signal
//async await ile useEffect kullanmak
 async function getMovies(page) {
try{
    setLoading(true); //spinnerımız
    setError("") // Hata Mesajı için 
  const res = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${api_key}&query=${query}&page=${page}`,{signal:signal});
  if(!res.ok){
    throw new Error("Bilinmeyen bir hata oluştu")
  }
  const data = await res.json()
  if(data.total_results === 0){
    throw new Error("Film Bulunamadı")
  }
  setMovies(data.results) 
  setTotalPages(data.total_pages)
  setTotalResults(data.total_results)
} catch(err) {
  if(err.name ==="AbortError"){
    console.log("aborted...")
  } else {
    setError(err.message) // Hata Mesajı için 
 }
}
   setLoading(false); //spinnerımız
}

if(query.length<4){
  setMovies([]);
  setError("");
  return;
}

getMovies(currentPage)
return () => {
  controller.abort();//UnMOUNT
}

//First Render(Mount)
//Fetch ile useEffect kullanmak

  // fetch(
  //   `https://api.themoviedb.org/3/search/movie?api_key=${api_key}&query=${query}`
  // )
  //   .then(res => res.json())
  //   .then(data => setMovies(data.results));

  },[query,currentPage])
return{movies,loading,error,currentPage,totalPages,total_results,nextPage,PreviousPage}
}