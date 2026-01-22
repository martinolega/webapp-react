import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import SingleMovie from "./pages/SingleMovie";

function App() {
  const appName = "Movies";

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route element={<Movies />} path="movies" />
            <Route element={<SingleMovie />} path="movies/:id" />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;