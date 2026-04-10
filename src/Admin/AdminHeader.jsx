import { Link, useNavigate } from "react-router-dom";
import { auth } from "../Firebase";
import { toast, ToastContainer } from "react-toastify";
export default function AdminHeader(){
  const nav = useNavigate();

  const handleLogout = async () => {
    try {
      toast.success("Logout successfully")
      await auth.signOut();
       
      nav('/'); // Redirect to  home page after logout
         } catch (error) {
      console.error('Error logging out: ', error);
    }
  };

    return(
        <>
        <div id="myHeader" className="header diki">
        <div className="container">
          <div className="row">
            <div className="col-md-10 col-sm-12">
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
               <div className="d-flex"> <h1 className="text-light">EVENT</h1><h1 className="text-light">EASE</h1></div>
                  <ul className="navbar-nav mr-auto" >
                  
                    <li className="nav-item active">
                      <Link className="nav-link" to={"/admin"}>
                        Dashboard
                     </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to={"/admin/addcategories"}>
                        Categories
                     </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to={"/admin/addpackages"}>
                        Packages
                     </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to={"/admin/managebookings"}>
                        Bookings
                     </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to={"/admin/customerqueries"}>
                        Customer Queries
                     </Link>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
            <div className="col-md-2">
              <div className="sealo">
                <ul className="d-flex">
                 
                  <li>
                    
                    <button className="btn btn-danger w-100" onClick={handleLogout}>Logout</button>
                  </li>

                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
        <ToastContainer />
        </>
      
      
      

    )
}