import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./components/SignUp.js";
import Login from "./components/Login.js";
import Navbar from "./components/Navbar.js";
import Homepage from "./components/pages/Homepage.js";
import ProtectedRoutes from "./components/ProtectedRoutes.js";
import PublicRoutes from "./components/PublicRoutes.js";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
                <Route path="/" element={<Signup />} />
                <Route path="/signup" element={ <PublicRoutes><Signup /></PublicRoutes>     } />
                <Route path="/login" element={ <PublicRoutes><Login /></PublicRoutes>     } />
                <Route path="/homepage" element={ <ProtectedRoutes><Homepage /></ProtectedRoutes>     } />

      </Routes>
    </Router>
  );
}

export default App;
