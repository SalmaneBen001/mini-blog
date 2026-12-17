import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import Navbar from "./components/Navbar";
import PostsList from "./pages/PostsList";
import PostDetail from "./pages/PostDetail";
import NewPost from "./pages/NewPost";
import NotFound from "./pages/NotFound";
import UsersList from "./pages/UsersList";
import UserProfile from "./pages/UserProfile";
import Favorites from "./pages/Favorites";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/articles" element={<PostsList />} />
          <Route path="/articles/:id" element={<PostDetail />} />
          <Route path="/nouveau" element={<NewPost />} />
          <Route path="/auteurs" element={<UsersList />} />
          <Route path="/auteurs/:id" element={<UserProfile />} />
          <Route path="/favoris" element={<Favorites />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
