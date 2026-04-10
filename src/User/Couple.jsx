import { HashLoader } from "react-spinners";
import { styleObj } from "../Apiservices/apiServices";
import { useState } from "react";

export default function Couple(){
  const[load,setLoad]=useState(true);
  setTimeout(() => {
    setLoad(false);
  }, 2000);
    return(
        <>
         <HashLoader loading={load} cssOverride={styleObj} size={70} color={"red"}/>
         <div className={load?"d-none":""}>
  {/* couple */}
  <div className="couple">
    <div className="container-fluid">
      <div className="row">
      <div className="col-md-9">
                <div className="titlepage text_align_center">
                  <h2 className="text-light mb-5">Our Couples</h2>
                </div>
              </div>
      </div>
      <div className="row">
        <div className="col-md-7">
          <div className="titlepage text_align_left">
            <span>Our introduction</span>
            <h2>Meet Happy Couple</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse
            </p>
            <a className="read_more whitebg" href="Javascript:void(0)">
              See More
            </a>
          </div>
        </div>
        <div className="col-md-5">
          <div className="doi">
            <figure>
              <img src="images/mul.png" alt="#" />
            </figure>
          </div>
        </div>
      </div>
    </div>
  </div>
  </div>
  {/* couple */}
</>

    )
}