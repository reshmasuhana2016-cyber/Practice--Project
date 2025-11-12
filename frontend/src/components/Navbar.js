import { useNavigate } from "react-router-dom"
import { useState, useEffect } from "react";
import getLoggedInUser from "./getLoggedInUser.js";

const Navbar = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("authToken"));
    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    const token = localStorage.getItem("authToken")
    
    const fetchuser = async() => {
        const user = await getLoggedInUser();
        setUser(user)
    }

    useEffect(() => {
        fetchuser();
    }, [token]);



    const handleSignUp = () => {
        navigate("/signup");
    }

    const handleLogin = () => {
        navigate("/login");
    }

    const handleLogout = () => {
        localStorage.removeItem("authToken");
    //    setIsLoggedIn(false);
       navigate("/login");
    }
    
  return (
    <div>
         <nav className="navbar navbar-expand-lg navbar-light bg-light">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">Navbar</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">Link</a>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Dropdown
          </a>
          <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
            <li><a className="dropdown-item" href="#">Action</a></li>
            <li><a className="dropdown-item" href="#">Another action</a></li>
            <li><hr className="dropdown-divider"/></li>
            <li><a className="dropdown-item" href="#">Something else here</a></li>
          </ul>
        </li>
        <li className="nav-item">
          <a className="nav-link disabled" href="#" tabindex="-1" aria-disabled="true">Disabled</a>
        </li>
      </ul>
      <div className="d-flex align-items-center">
            {!token ? (
              <>
                <button
                  className="btn btn-outline-primary mx-1"
                  onClick={handleSignUp}
                >
                  Sign Up
                </button>
                <button
                  className="btn btn-outline-success mx-1"
                  onClick={handleLogin}
                >
                  Login
                </button>
              </>
            ) : (
              <>
                {user && (
                  <span className="me-2 fw-bold text-primary">
                    {user.name}
                  </span>
                )}
                <button
                  className="btn btn-outline-danger mx-1"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            )}
          </div>
    </div>
  </div>
</nav>
    </div>
  )
}

export default Navbar
