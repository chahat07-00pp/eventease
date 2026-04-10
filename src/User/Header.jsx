import { auth } from '../Firebase'; // Ensure this import is correct
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const [user, setUser] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);  // Update user state based on auth changes
    });

    // Cleanup the subscription on component unmount
    return () => unsubscribe();
  }, [auth]);  // Only re-run if `auth` changes (not needed usually)

  const handleLogout = async () => {
    try {
      await signOut(auth);  // Sign out from Firebase
      nav('/'); // Redirect to the home page after logout
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  return (
    <div id="myHeader" className="header diki">
      <div className="container">
        <div className="row">
          <div className="col-md-8 col-sm-12">
            <nav className="navigation navbar navbar-expand-md navbar-dark ">
              <button
                className="navbar-toggler"
                type="button"
                data-toggle="collapse"
                data-target="#navbarsExample04"
                aria-controls="navbarsExample04"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon" />
              </button>
              <div className="collapse navbar-collapse" id="navbarsExample04">
                <ul className="navbar-nav mr-auto">
                  
                  <li className="nav-item active">
                    <Link className="nav-link" to={"/"}>
                      Home
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to={"/about"}>
                      About
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to={"/categories"}>
                      Categories
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to={"/packages"}>
                      Packages
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to={"/gallery"}>
                      Gallery
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to={"/contact"}>
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
          <div className="col-md-4">
            <div className="sealo">
              <ul className="d-flex">
                {user ? (
                  <>
                    <li>
                      <Link to={"/mybookings"}> MyBookings</Link>
                    </li>
                    <li>
                      <button className="btn btn-danger w-100" onClick={handleLogout}>
                        Logout
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <Link to={"/register"}>
                        <button className="btn btn-primary w-75">Register</button>
                      </Link>
                    </li>
                    <li>
                      <Link to={"/userlogin"}>
                        <button className="btn btn-danger w-75">Login</button>
                      </Link>
                    </li>
                    <li>
                      <Link to={"/adminlogin"}>
                        <button className="btn btn-success">
                          <i className="bi bi-person-fill"></i>
                        </button>
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
