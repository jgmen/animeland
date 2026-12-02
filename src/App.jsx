import { Route, Routes } from "react-router-dom";

import Home from "./views/Home/Home";
import AnimeInfo from "./views/AnimeInfo/AnimeInfo";
import NotFound from "./views/NotFound/NotFound";
import Search from "./views/Search/Search";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/animes/:animeId" element={<AnimeInfo />} />
      <Route path="/search/:animeTitle" element={<Search />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
