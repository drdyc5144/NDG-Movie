import "./App.css";
import { HashRouter, Routes, Route } from "react-router-dom";
import RouterError from "./Components/RouterError";
import LandingPage from "./Components/Landing/LandingPage";
import SignUp from "./Components/Auth/SignUp";
import Login from "./Components/Auth/Login";
import DashBoard from "./Components/Page/UserDashBoard/Dashboard";
import Movies from "./Components/Page/UserDashBoard/Movies";
import Movies1 from "./Components/Page/UserDashBoard/MoviesDetails/Movies1";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="*" element={<RouterError />} />

        <Route path="/" element={<LandingPage />} />
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/Login" element={<Login />} />

        <Route path="/DashBoard" element={<DashBoard />}>
          <Route index element={<Movies />} />
        </Route>
        <Route path="movies/:id" element={<Movies1 />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
