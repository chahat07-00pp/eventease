import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../Firebase";

export default function Dashboard(){
  const [userCount, setUserCount] = useState(0);
  const [categoryCount, setCategoryCount] = useState(0);
  const [packageCount, setPackageCount] = useState(0);
  const [bookingCount, setBookingCount] = useState(0);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const usersSnapshot = await getDocs(collection(db, 'users'));
        setUserCount(usersSnapshot.size);

        const categoriesSnapshot = await getDocs(collection(db, 'categories'));
        setCategoryCount(categoriesSnapshot.size);

        const packagesSnapshot = await getDocs(collection(db, 'packages'));
        setPackageCount(packagesSnapshot.size);

        const bookingsSnapshot = await getDocs(collection(db, 'bookings'));
        setBookingCount(bookingsSnapshot.size);
      } catch (error) {
        console.error("Error fetching document counts: ", error);
      }
    };

    fetchCounts();
  }, []);
    return(
        <>
  {/* gallery */}
  <div className="gallery">
    <div className="container">
      <div className="row">
        <div className="col-md-12">
          <div className="titlepage">
            <h2>WELCOME ADMIN!!!</h2>
          </div>
        </div>
      </div>
      <div className="tz-gallery">
        <div className="row">
          <div className="col-md-6">
          <div className="card mb-3 p-3" style={{ maxWidth: 540,border:"4px solid black" }}>
            <div className="row g-0">
              <div className="col-md-4 mt-3">
                <img src="/images/classification.png" className="rounded-start" alt="..."  height={300}/>
              </div>
              <div className="col-md-8 mt-3">
                <div className="card-body">
                  <h1 className="card-title" style={{fontWeight:"bolder"}}>Total Catgories</h1>
                  <h1 style={{fontWeight:"bolder",fontSize:"35px"}}>{categoryCount}</h1>
                </div>
              </div>
            </div>
          </div>

          </div>
          <div className="col-md-6">
          <div className="card mb-3 p-3" style={{ maxWidth: 540,border:"4px solid black" }}>
            <div className="row g-0">
              <div className="col-md-4 mt-3">
                <img src="/images/new-features.png" className="rounded-start" alt="..."  height={300}/>
              </div>
              <div className="col-md-8 mt-3">
                <div className="card-body">
                  <h1 className="card-title" style={{fontWeight:"bolder"}}>Total Packages</h1>
                  <h1 style={{fontWeight:"bolder",fontSize:"35px"}}>{packageCount}</h1>
                </div>
              </div>
            </div>
          </div>

          </div>
          <div className="col-md-6 mt-5">
          <div className="card mb-3 p-3" style={{ maxWidth: 540,border:"4px solid black" }}>
            <div className="row g-0">
              <div className="col-md-4 mt-3">
                <img src="/images/clipboard.png" className="rounded-start" alt="..."  height={300}/>
              </div>
              <div className="col-md-8 mt-3">
                <div className="card-body">
                  <h1 className="card-title" style={{fontWeight:"bolder"}}>Total Bookings</h1>
                  <h1 style={{fontWeight:"bolder",fontSize:"35px"}}>{bookingCount}</h1>
                </div>
              </div>
            </div>
          </div>

          </div>
          <div className="col-md-6 mt-5">
          <div className="card mb-3 p-3" style={{ maxWidth: 540,border:"4px solid black" }}>
            <div className="row g-0">
              <div className="col-md-4 mt-3">
                <img src="/images/teamwork.png" className="rounded-start" alt="..."  height={300}/>
              </div>
              <div className="col-md-8 mt-3">
                <div className="card-body">
                  <h1 className="card-title" style={{fontWeight:"bolder"}}>Total Users</h1>
                  <h1 style={{fontWeight:"bolder",fontSize:"35px"}}>{userCount}</h1>
                </div>
              </div>
            </div>
          </div>

          </div>
          
        </div>
      </div>
    </div>
  </div>
  {/* end gallery */}
</>

    )
}