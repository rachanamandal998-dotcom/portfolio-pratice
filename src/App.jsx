import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Team from "./pages/Team";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/team" element={<Team />} />
        <Route path="/team/:username" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
