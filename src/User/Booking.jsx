import { useEffect, useState } from "react";
import { toast, ToastContainer } from 'react-toastify';

import { useNavigate, useParams } from "react-router-dom";
import apiServices from "../Apiservices/apiServices";
import { getAuth } from "firebase/auth";
import { serverTimestamp } from "firebase/firestore";

export default function Booking(){
    const [data, setData] = useState({});
    const[startDate,setStartDate]=useState("");
    const[endDate,setEndDate]=useState("");
    const { id } = useParams();
    const nav = useNavigate();
    useEffect(() => {
        getPackages(id);
    }, [id]);

    const getPackages = async (id) => {
        try {
            const packageData = await apiServices.getsinglePackage(id);
            if (packageData.exists()) {
                setData({ ...packageData.data(), id: packageData.id });
            } else {
                console.error("No such document!");
            }
        } catch (error) {
            console.error("Error fetching package data:", error);
        }
    };
    const handleBooking = async(e)=>{
        e.preventDefault();
        try {
          // Get the current user ID from Firebase Authentication
          const auth = getAuth();
         const user = auth.currentUser;
    
          if (!user) {
              toast.error("User not authenticated",{
                position:"top-center"
              });
              return;
          }
    
      const userId = user.uid;
          console.log(userId)
         let newBooking = {
              packageId:id,
             userId,
             startDate,
             endDate,
             status:"Pending",
             created_at:serverTimestamp()
         };
         await apiServices.addBooking(newBooking);
         toast.success("Booking Successfull", {
             position: "top-center"
         })
         setTimeout(() => {
          nav("/mybookings")
         }, 1500);
     } catch (error) {
         toast.error("Something is wrong, please wait", {
             position: "top-center"
         });
         console.log(error);
     }
    }

    return(
        <>
         {/* contact */}
         <div className="contact">
            <div className="container">
                <div className="row ">
                    <div className="col-md-12">
                        <div className="titlepage text_align_center">
                            <h2>BOOK NOW</h2>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="loginimg">
                            <figure>
                                <img src="/images/g9.jpg" alt="#" />
                            </figure>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <form id="request" className="main_form" onSubmit={handleBooking}>
                            <div className="row">
                                <div className="col-md-12">
                                    <label>Package Name</label>
                                    <input
                                        className="contactus"
                                        placeholder=""
                                        type="text"
                                        name="packageName"
                                        value={data?.packageName || ''}
                                        readOnly
                                    />
                                </div>
                                <div className="col-md-12">
                                    <label>Start Date</label>
                                    <input
                                        className="contactus"
                                        placeholder=""
                                        type="datetime-local"
                                        name="startDate"
                                        value={startDate}
                                        onChange={(e)=>{setStartDate(e.target.value)}}
                                    />
                                </div>
                                <div className="col-md-12">
                                    <label>End Date</label>
                                    <input
                                        className="contactus"
                                        placeholder=""
                                        type="datetime-local"
                                        name="endDate"
                                        value={endDate}
                                        onChange={(e)=>{setEndDate(e.target.value)}}
                                    />
                                </div>
                                <div className="col-md-12">
                                    <button type="submit" className="btn btn-danger btn-lg w-50 offset-md-3 mt-3">Book</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
         </div>
         {/* contact */}
         <ToastContainer/>
        </>
    )
}
