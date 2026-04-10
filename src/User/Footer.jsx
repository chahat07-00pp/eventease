import React, { useRef } from 'react';

export default function Footer() {
  
  return (
    <>
      {/*  footer */}
      <footer>
        <div className="footer">
          <div className="container">
            <div className="row border_bo1 ">
              <div className="col-md-6 offset-md-5">
                <a className="logof" href="index.html">
                  <img src="images/logo.png" alt="#" />
                </a>
                
              </div>
              
            </div>
          </div>
          <div className="copyright">
            <div className="container">
              <div className="row">
                <div className="col-md-12">
                  <p>
                    © 2020 All Rights Reserved.{" "}
                    SETTLE
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      {/* end footer */}
    </>
  );
}
