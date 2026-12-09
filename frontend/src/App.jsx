import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { LandingPage } from "./pages/LandingPage";
import { RouterNotesPage } from "./pages/RouterNotesPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-dvh bg-black text-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/router-notes" element={<RouterNotesPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
