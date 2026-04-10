import { useEffect, useState } from "react";
import apiServices, { styleObj } from "../Apiservices/apiServices";
import { Link } from "react-router-dom";
import { HashLoader } from "react-spinners";

export default function Packages(){
    const[data,setData]=useState([])
    const[load,setLoad]=useState(true);

    setTimeout(() => {
      setLoad(false);
    }, 2000);
    useEffect(() => {
        getPackages();
    }, []);

    const getPackages = async () => {
        const packageData = await apiServices.getallPackages();
        setData(packageData.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    };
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
            <h2>Our Packages</h2>
          </div>
        </div>
      </div>
      <div className="tz-gallery">
        <div className="row justify-content-around">
            {data?.map((el)=>(
                <>
    <div classname="col-md-4 ma_bottom30" style={{marginTop:"20px"}}>
    <Link to={"/packages"}>
    <div classname="lightbox">
      <img src={el.imageUrl}  alt="Bridge" style={{height:'300px',width:"400px"}} />
      <div classname="view_main">
      <h2 className="text-center" style={{fontWeight:"bolder"}}>{el?.packageName}</h2>
      <Link to={`/packagedetails/${el.id}`}>
      <button className="btn btn-primary w-50">View Details</button>
      </Link>
      <Link to={`/book/${el.id}`}>
        <button className="btn btn-danger w-50">Book Now</button>
        </Link>
      </div>
     
    </div>
    </Link>
   
  </div>
 
                </>
            ))}
          
        </div>
      </div>
    </div>
  </div>
  </div>
  {/* end gallery */}
</>

    )
}