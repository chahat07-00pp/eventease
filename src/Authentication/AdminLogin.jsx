import { useState } from "react";
import { auth, googleProvider } from "../Firebase";
import { signInWithEmailAndPassword} from "firebase/auth";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link, useNavigate } from "react-router-dom";
import { HashLoader } from "react-spinners";
import { styleObj } from "../Apiservices/apiServices";

export default function AdminLogin(){
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const[load,setLoad]=useState(true);
    const nav=useNavigate()

    setTimeout(() => {
      setLoad(false);
    }, 2000);

    const handleLogin=async(e)=>{
        e.preventDefault();
        setLoad(true);
        if( email==="" || password===""){
            toast.error("all fields are mandatory",{
              position:"top-center"
            })
        }
        else{
        try{
          if(email==="admin@gmail.com"){
            await signInWithEmailAndPassword(auth,email,password);
            toast.success(" Login Successfull",{
                position:"top-center"
            })
            setTimeout(() => {
              setLoad(false);
                nav("/admin")
            }, 1000);
          }
          else{
            toast.error("you are not supposed to login admin pannel!!!!",{
                position:"top-center"
            })
            setTimeout(() => {
              setLoad(false);
            }, 2000);
          }
        }
        catch(error){
           toast.error("Inavalid Credentials!!",{
            position:"top-center"
           }) 
           setTimeout(() => {
            setLoad(false);
           }, 2000);
           console.log(error);
        }
        
    }
  }
    return(
        <>
         {/* contact */}
         <HashLoader loading={load} cssOverride={styleObj} size={70} color={"red"}/>
         <div className={load?"d-none":""}>
  <div className="contact">
    <div className="container">
      <div className="row ">
        <div className="col-md-12">
          <div className="titlepage text_align_center">
            <h2>ADMIN LOGIN </h2>
          </div>
        </div>
        <div className="col-md-6">
          <div className="loginimg">
            <figure>
              <img src="images/g9.jpg" alt="#" />
            </figure>
          </div>
        </div>
        <div className="col-md-6">
          <form id="request" className="main_form" onSubmit={handleLogin}>
            <div className="row">
              <div className="col-md-12">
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
                <button type="submit" className="btn btn-danger btn-lg w-50 offset-md-3 mt-3">Login</button>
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