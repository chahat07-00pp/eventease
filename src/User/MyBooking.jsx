import { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import apiServices, { styleObj } from "../Apiservices/apiServices";
import { Link } from "react-router-dom";
import { HashLoader } from "react-spinners";

export default function MyBookings(){
  const [bookingData, setBookingData] = useState([]);
  const[load,setLoad]=useState(true);
  const auth = getAuth();
  const user = auth.currentUser;

  setTimeout(() => {
    setLoad(false);
  }, 2000);
  
  useEffect(() => {
    if (user) {
      getMyBookings(user.uid); // Pass user's UID to fetch bookings
    }
  }, [user]);

  const getMyBookings = async (userId) => {
    try {
      // Fetch packages and bookings
      const packageCollection = await apiServices.getallPackages();
      const bookingCollection = await apiServices.getBookingsByUserId(userId); // Adjust API method to fetch bookings by userId

      const packageData = packageCollection.docs.map(doc => ({ ...doc.data(), id: doc.id }));
      const bookings = bookingCollection.docs.map(doc => ({ ...doc.data(), id: doc.id }));

      // Join bookings with properties
      const joinedData = bookings.map(booking => {
        const packages = packageData.find(pack => pack.id === booking.packageId);
        return {
          ...booking,
          packages,
        };
      });

      // Update state with filtered bookings
      setBookingData(joinedData);
      console.log(joinedData)
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };
    return(
        <>
        <>
        <HashLoader loading={load} cssOverride={styleObj} size={70} color={"red"}/>
        <div className={load?"d-none":""}>
  {/* contact */}
  <div className="contact">
    <div className="container-fluid">
      <div className="row ">
        <div className="col-md-12">
          <div className="titlepage text_align_center">
            <h2>Booking Details</h2>
          </div>
        </div>
        <div className="col-md-12 table-responsive">
        <table class="table table-bordered text-light">
  <thead>
  <tr>
      <th scope="col">Sr No.</th>
      <th scope="col">Package Details</th>
      <th scope="col">Image</th>
      <th scope="col">Status</th>
    </tr>
  </thead>
  <tbody>
  {
    bookingData?.map((el,index)=>(
      <>
      <tr>
      <th scope="row">{index+1}</th>
      <td>
        <ul>
          <li><span style={{fontWeight:"bolder",color:"skyblue"}}>Name:</span>{el?.packages?.packageName}</li>
          <li><span style={{fontWeight:"bolder",color:"skyblue"}}>Price:</span>Rs.{el?.packages?.price}</li>
          <li><span style={{fontWeight:"bolder",color:"skyblue"}}>Features:</span>{el?.packages?.features}</li>
          <li><span style={{fontWeight:"bolder",color:"skyblue"}}>Description:</span>{el?.packages?.description}</li>
        </ul>
      </td>
      <td>
      <img src={el.packages?.imageUrl} alt="Package" height={300} width={"300px"} />
      </td>
      <td>{el?.status}</td>
      
    </tr>
  
     
      </>
    ))
   }
  
  </tbody>
</table>
        </div>
      </div>
    </div>
  </div>
  </div>
  {/* contact */}
</>

        </>
    )
}