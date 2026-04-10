import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { auth } from "../Firebase";
import apiServices, { styleObj } from "../Apiservices/apiServices";
import { HashLoader } from "react-spinners";

export default function Register(){
  const[name,setName]=useState("")
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  const[contact,setContact]=useState("")
  const[address,setAddress]=useState("")
  const[load,setLoad]=useState(true);

  setTimeout(() => {
    setLoad(false);
  }, 2000);

  const handleRegister= async (e)=>{
    e.preventDefault();
    setLoad(true);
    if(name==="" || email==="" || password==="" || contact==="" || address==="" ){
      toast.error("All fields are mandatory",{
        position:"top-center"
      })
    } else if (password.length < 6) {
      toast.error("Password must be at least 6 characters long", {
          position: "top-center"
      });
    }
    else{
      try{
        const userCredentails = await createUserWithEmailAndPassword(auth,email,password);
        const user = userCredentails.user

        let newUser={
          name,
          email,
          password,
          contact,
          address,
          uid:user.uid
        }
        await apiServices.RegisterUser(newUser)
        toast.success("User Regsitered Successfully",{
          position:"top-center"
        })
        setTimeout(() => {
          setLoad(false);
        }, 2000);
      }
      catch (error) {
        if (error.code === 'auth/email-already-in-use') {
            toast.error("Email already exists", {
                position: "top-center"
            });
        } else {
            toast.error("Something went wrong!!!", {
                position: "top-center"
            });
            console.log("Error details:", error);
        }
        setTimeout(() => {
          setLoad(false);
        }, 2000);
    }
    }

  }
    return(
        <>
         <HashLoader loading={load} cssOverride={styleObj} size={70} color={"red"}/>
         <div className={load?"d-none":""}>
         {/* contact */}
  <div className="contact">
    <div className="container">
      <div className="row ">
        <div className="col-md-12">
          <div className="titlepage text_align_center">
            <h2>REGISTER HERE</h2>
          </div>
        </div>
        <div className="col-md-6">
          <div className="mapimg">
            <figure>
              <img src="images/g9.jpg" alt="#" />
            </figure>
          </div>
        </div>
        <div className="col-md-6">
          <form id="request" className="main_form" onSubmit={handleRegister}>
            <div className="row">
              <div className="col-md-6 ">
                <label>Name</label>
                <input
                  className="contactus"
                  placeholder="Your Name"
                  type="text"
                  name="Name"
                  value={name}
                  onChange={(e)=>{setName(e.target.value)}}
                />
              </div>
              <div className="col-md-6">
                <label>Email</label>
                <input
                  className="contactus"
                  placeholder="Your Email"
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e)=>{setEmail(e.target.value)}}
                />
              </div>
              <div className="col-md-12">
                <label>Password</label>
                <input
                  className="contactus"
                  placeholder="Please enter atleast 6 characters"
                  type="password"
                  name="password"
                  value={password}
                  onChange={(e)=>{setPassword(e.target.value)}}
                />
              </div>
              <div className="col-md-12">
                <label>Contact</label>
                <input
                  className="contactus"
                  placeholder="Your Contact Number"
                  type="text"
                  name="contact"
                  pattern="\d{10}"
                  value={contact}
                  onChange={(e)=>{setContact(e.target.value)}}
                />
              </div>
              <div className="col-md-12">
                <label>Address</label>
                <textarea
                  className="textarea"
                  placeholder="Your Address"
                  type="type"
                  message="Name"
                  defaultValue={""}
                  value={address}
                  onChange={(e)=>{setAddress(e.target.value)}}
                />
              </div>
              <div className="col-md-12">
                <button type="submit" className="btn btn-danger btn-lg w-50 offset-md-3">Register</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
  </div>
  {/* contact */}
  <ToastContainer/>
        </>
    )
}