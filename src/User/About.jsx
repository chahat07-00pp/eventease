import { HashLoader } from "react-spinners";
import { styleObj } from "../Apiservices/apiServices";
import { useState } from "react";

export default function About(){
  const[load,setLoad]=useState(true);
  setTimeout(() => {
    setLoad(false);
  }, 2000);
    return(
        <>
         <HashLoader loading={load} cssOverride={styleObj} size={70} color={"red"}/>
         <div className={load?"d-none":""}>
        {/* about */}
        <div className="about">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div className="titlepage text_align_center">
                  <h2>About Us</h2>
                </div>
              </div>
              <div className="col-md-10 offset-md-1">
                <div className="about_img text_align_center">
                  <figure>
                    <img src="images/about.jpg" alt="#" />
                  </figure>
                </div>
              </div>
              <div className="col-md-8 offset-md-2">
                <div className="about_img text_align_center">
                <p>
            Welcome to Settle, where your vision becomes our mission. As a premier event planning company, we specialize in transforming ordinary moments into extraordinary memories. Whether you're planning an intimate gathering, a lavish wedding, or a corporate event, 
            we bring a blend of creativity, precision, and passion to every project.
              <br />
              We believe that every event is unique, just like the people behind it. That's why we take the time to understand your vision, needs, and expectations. From conceptualization to execution, we work closely with you to ensure that every detail reflects your style and personality.
            Our approach combines meticulous planning with innovative design, ensuring that each event is not only seamless but also visually stunning. We manage all aspects of event planning, from venue selection and décor 
            to entertainment and catering, so you can focus on enjoying your special day.
            </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
        {/* end about */}
      </>
      
      
    )
}