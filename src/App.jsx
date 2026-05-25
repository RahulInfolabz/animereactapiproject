import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./Pages/Home"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Animes from "./Pages/Animes";
import SearchReuslts from "./Pages/SearchReuslts";
import AnimeDetails from "./Pages/AnimeDetails";

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/animes" element={<Animes />} />
          <Route path="/searchresults" element={<SearchReuslts />} />
          <Route path="/animedetails/:id" element={<AnimeDetails />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
