import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import Navbar from "./components/Navbar";
import PostsList from "./pages/PostsList";
import PostDetail from "./pages/PostDetail";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/articles" element={<PostsList />} />
          <Route path="/articles/:id" element={<PostDetail />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
