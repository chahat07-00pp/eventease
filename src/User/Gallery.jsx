import { HashLoader } from "react-spinners";
import { styleObj } from "../Apiservices/apiServices";
import { useState } from "react";

export default function Gallery(){
  const[load,setLoad]=useState(true);
  setTimeout(() => {
    setLoad(false);
  }, 2000);
    return(
        <>
         <HashLoader loading={load} cssOverride={styleObj} size={70} color={"red"}/>
         <div className={load?"d-none":""}>
  {/* gallery */}
  <div className="gallery">
    <div className="container">
      <div className="row">
        <div className="col-md-12">
          <div className="titlepage">
            <h2>Our Gallery</h2>
          </div>
        </div>
      </div>
      <div className="tz-gallery">
        <div className="row">
          <div className="col-md-4">
            <div className="row">
              <div className="col-md-12 ma_bottom30">
                <div className="lightbox">
                  <img src="images/g1.jpg" alt="Bridge" />
                  <div className="view_main">
                    <h3>Couple</h3>
                    <a className="view_btn" href="images/g1.jpg">
                      <i className="fa fa-search-plus" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-12 ma_bottom30">
                <div className="lightbox">
                  <img src="images/g4.jpg" alt="Bridge" />
                  <div className="view_main">
                    <h3>Couple</h3>
                    <a className="view_btn" href="images/g4.jpg">
                      <i className="fa fa-search-plus" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="row">
              <div className="col-md-12 ma_bottom30">
                <div className="lightbox">
                  <img src="images/g2.jpg" alt="Bridge" />
                  <div className="view_main">
                    <h3>Couple</h3>
                    <a className="view_btn" href="images/g2.jpg">
                      <i className="fa fa-search-plus" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-12 ma_bottom30">
                <div className="lightbox">
                  <img src="images/g5.jpg" alt="Bridge" />
                  <div className="view_main">
                    <h3>Couple</h3>
                    <a className="view_btn" href="images/g5.jpg">
                      <i className="fa fa-search-plus" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="row">
              <div className="col-md-12 ma_bottom30">
                <div className="lightbox">
                  <img src="images/g3.jpg" alt="Bridge" />
                  <div className="view_main">
                    <h3>Couple</h3>
                    <a className="view_btn" href="images/g3.jpg">
                      <i className="fa fa-search-plus" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-12 ma_bottom30">
                <div className="lightbox">
                  <img src="images/g6.jpg" alt="Bridge" />
                  <div className="view_main">
                    <h3>Couple</h3>
                    <a className="view_btn" href="images/g6.jpg">
                      <i className="fa fa-search-plus" aria-hidden="true" />
                    </a>
                  </div>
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