import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import apiServices, { styleObj } from "../Apiservices/apiServices";
import { HashLoader } from "react-spinners";

export default function Index(){
  const[data,setData]=useState([])
  const[load,setLoad]=useState(true);

  setTimeout(() => {
    setLoad(false);
  }, 2000);
    useEffect(() => {
        getCategories();
    }, []);

    const getCategories = async () => {
        const categoryData = await apiServices.getallCategories();
        setData(categoryData.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    };
    return(
        <>
         <HashLoader loading={load} cssOverride={styleObj} size={70} color={"red"}/>
         <div className={load?"d-none":""}>
        {/* top */}
        <div className="full_bg">
          {/* header inner */}
          <div className="top_section">
            <div className="container-fluid">
              <div className="row">
                <div className=" col-md-2 col-sm-3 col logo_section">
                  <div className="full">
                    <div className="center-desk">
                      <div className="logo">
                        <a href="index.html">
                          <img src="images/logo.png" alt="#" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* end header inner */}
          {/* end header */}
          <div className="slider_main">
            <div className="container-fluid">
              <div className="row">
                <div className="col-md-8">
                  {/* carousel code */}
                  <div id="carouselExampleIndicators" className="carousel slide">
                    <ol className="carousel-indicators">
                      <li
                        data-target="#carouselExampleIndicators"
                        data-slide-to={0}
                        className="active"
                      />
                      <li
                        data-target="#carouselExampleIndicators"
                        data-slide-to={1}
                      />
                      <li
                        data-target="#carouselExampleIndicators"
                        data-slide-to={2}
                      />
                    </ol>
                    <div className="carousel-inner">
                      {/* first slide */}
                      <div className="carousel-item active">
                        <div className="carousel-caption d-md-block cuplle">
                          <h3 data-animation="animated bounceInLeft">Love</h3>
                          <h3 data-animation="animated bounceInLeft">
                            Wedding Couple
                          </h3>
                          <h3 data-animation="animated bounceInLeft">Groom Woman</h3>
                          <Link to={"/contact"}>
                          <button
                            className="btn btn-primary  read_more whitebg"
                            data-animation="animated bounceInLeft"
                          >
                            Contact Us
                          </button>
                          </Link>
                        </div>
                      </div>
                      {/* second slide */}
                      <div className="carousel-item">
                        <div className="carousel-caption d-md-block cuplle">
                          <h3 data-animation="animated bounceInLeft">Love</h3>
                          <h3 data-animation="animated bounceInLeft">
                            Wedding Couple
                          </h3>
                          <h3 data-animation="animated bounceInLeft">Groom Woman</h3>
                          <Link to={"/contact"}>
                          <button
                            className="btn btn-primary  read_more whitebg"
                            data-animation="animated bounceInLeft"
                          >
                            Contact Us
                          </button>
                          </Link>
                        </div>
                      </div>
                      {/* third slide */}
                      <div className="carousel-item">
                        <div className="carousel-caption d-md-block cuplle">
                          <h3 data-animation="animated bounceInLeft">Love</h3>
                          <h3 data-animation="animated bounceInLeft">
                            Wedding Couple
                          </h3>
                          <h3 data-animation="animated bounceInLeft">Groom Woman</h3>
                          <Link to={"/contact"}>
                          <button
                            className="btn btn-primary  read_more whitebg"
                            data-animation="animated bounceInLeft"
                          >
                            Contact Us
                          </button>
                          </Link>
                        </div>
                      </div>
                    </div>
                    {/* controls */}
                    <a
                      className="carousel-control-prev"
                      href="#carouselExampleIndicators"
                      role="button"
                      data-slide="prev"
                    >
                      <i className="fa fa-angle-left" aria-hidden="true" />
                      <span className="sr-only">Previous</span>
                    </a>
                    <a
                      className="carousel-control-next"
                      href="#carouselExampleIndicators"
                      role="button"
                      data-slide="next"
                    >
                      <i className="fa fa-angle-right" aria-hidden="true" />
                      <span className="sr-only">Next</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* end banner */}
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
            <Link className="read_more" to={"/about"}>
              About More
            </Link>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* end about */}
   {/* gallery */}
   <div className="gallery">
    <div className="container">
      <div className="row">
        <div className="col-md-12">
          <div className="titlepage">
            <h2>Our Categories</h2>
          </div>
        </div>
      </div>
      <div className="tz-gallery">
        <div className="row justify-content-around">
            {data?.slice(0,8)?.map((el)=>(
                <>
                <div classname="col-md-4 ma_bottom30">
    <Link to={`/categorypackages/${el.id}`}>
    <div classname="lightbox">
      <img src={el.imageUrl}  alt="Bridge" style={{height:'300px',width:"400px"}} />
      <div classname="view_main">
        <h2 className="bg-dark text-light text-center mb-5">{el?.categoryName}</h2>
        <a classname="view_btn" href="images/g4.jpg">
          <i classname="fa fa-search-plus" aria-hidden="true"></i>
        </a>
        <i classname="fa fa-search-plus" aria-hidden="true"></i>
      </div>
      <i classname="fa fa-search-plus" aria-hidden="true"></i>
    </div>
    </Link>
    <i classname="fa fa-search-plus" aria-hidden="true"></i>
  </div>
  <i classname="fa fa-search-plus" aria-hidden="true"></i>
                </>
            ))}
        </div>
      </div>
    </div>
  </div>
  {/* end gallery */}
  {/* couple */}
  <div className="couple">
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-7">
          <div className="titlepage text_align_left">
            <span>Our introduction</span>
            <p>
            We believe that every event is unique, just like the people behind it. That's why we take the time to understand your vision, needs, and expectations. From conceptualization to execution, we work closely with you to ensure that every detail reflects your style and personality.

      Our approach combines meticulous planning with innovative design, ensuring that each event is not only seamless but also visually stunning. We manage all aspects of event planning, from venue selection and décor to entertainment and catering, so you can focus on enjoying your special day.
            </p>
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
  {/* couple */}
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
          <div className="col-md-12">
            <p className="text_align_center">
              It is a long established fact that a reader will be distracted by
              the readable content of a page when looking at its layout. The
              point of using Lorem Ipsum is that it has a more-or-less normal
              distribution of letters, as
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* end gallery */}
 </div> 
</>

      
      
    )
}