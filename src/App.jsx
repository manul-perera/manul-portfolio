import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Home } from "./pages/Home"
import { NotFound } from "./pages/NotFound"
import SocialMediaPosts from "./pages/SocialMediaPosts"

function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound/>}/>
        <Route path="social-media-posts" element={<SocialMediaPosts/>}/>
      </Routes>
      </BrowserRouter>
    </>
  );
}

export default App
