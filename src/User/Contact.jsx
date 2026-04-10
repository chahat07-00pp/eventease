import { serverTimestamp } from "firebase/firestore";
import { useState } from "react"
import apiServices, { styleObj } from "../Apiservices/apiServices";
import { toast, ToastContainer } from "react-toastify";

import { HashLoader } from "react-spinners";

export default function Contact(){
  const[name,setName]=useState("");
  const[email,setEmail]=useState("");
  const[subject,setSubject]=useState("");
  const[message,setMessage]=useState("");
  const[load,setLoad]=useState(true);

  setTimeout(() => {
    setLoad(false);
  }, 2000);

  const addQuery = async (e) => {
    e.preventDefault();
    setLoad(true);
    try {
      let newQuery = {
        name,
        email,
        subject,
        message,
        status:"Active",
        createdAt: serverTimestamp()
      };
      await apiServices.addQuery(newQuery);
      toast.success("Message Sent Successfully", {
        position: "top-center"
      });
      setTimeout(() => {
        setLoad(false);
      }, 2000);
    } catch (error) {
      toast.error("Something went wrong", {
        position: "top-center"
      });
      setTimeout(() => {
        setLoad(false);
      }, 20000);
      console.log(error);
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
            <h2>Contact Us</h2>
          </div>
        </div>
        <div className="col-md-6">
          <div className="mapimg">
            <figure>
              <img src="images/map.png" alt="#" />
            </figure>
          </div>
        </div>
        <div className="col-md-6">
          <form onSubmit={addQuery} className="main_form">
            <div className="row">
              <div className="col-md-6 ">
                <label>Name</label>
                <input
                  className="contactus"
                  placeholder=""
                  type="text"
                  name=" Name"
                  required
                  value={name}
                  onChange={(e)=>{setName(e.target.value)}}
                />
              </div>
              <div className="col-md-6">
                <label>Email</label>
                <input
                  className="contactus"
                  placeholder=""
                  type="email"
                  name="Phone Number"
                  required
                  value={email}
                  onChange={(e)=>{setEmail(e.target.value)}}
                />
              </div>
              <div className="col-md-12">
                <label>Subject</label>
                <input
                  className="contactus"
                  placeholder=""
                  type="text"
                  name="Email"
                  required
                  value={subject}
                  onChange={(e)=>{setSubject(e.target.value)}}
                />
              </div>
              <div className="col-md-12">
                <label>Message</label>
                <textarea
                  className="textarea"
                  placeholder=""
                  message="Name"
                  defaultValue={""}
                  required
                  value={message}
                  onChange={(e)=>{setMessage(e.target.value)}}
                />
              </div>
              <div className="col-md-12">
                <button type="submit" className="send_btn">Send</button>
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

        </>
    )
}