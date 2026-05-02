import { BrowserRouter, Route, Routes } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import Home from "./components/Home";
import Auth from "./components/Auth";
import Profile from "./components/Profile";
import Settings from "./components/Settings";

function App() {

  return (
    <main className="flex min-h-svh w-full flex-col gap-2 dark:bg-gray-800">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/home" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </BrowserRouter>
    </main>
  )
}

export default App
