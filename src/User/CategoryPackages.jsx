import { useEffect, useState } from "react";
import apiServices, { styleObj } from "../Apiservices/apiServices";
import { Link, useParams } from "react-router-dom";
import { HashLoader } from "react-spinners";

export default function CategoryPackages(){
    const[data,setData]=useState([])
    const[load,setLoad]=useState(true);
    const { id } = useParams(); // Assuming you're using React Router to get the categoryId

    setTimeout(() => {
      setLoad(false);
    }, 2000);
    
    useEffect(() => {
      getPackages();
    }, [id]); // Include categoryId as a dependency
  
    const getPackages = async () => {
      try {
        const querySnapshot = await apiServices.getPackagesByCategoryId(id); // Pass categoryId to fetch properties
        setData(querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })));
      } catch (error) {
        console.error("Error fetching packages:", error);
      }
    };
    return(

        <>
         <HashLoader loading={load} cssOverride={styleObj} size={70} color={"red"}/>
         <div className={load?"d-none":""}>
        {data.length<0 ? (
          <>
          <h2>Curently there is no any package available for this category</h2>
          </>
        ):(
          <>
          
          </>
        )}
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
        <button className="btn btn-primary w-50">View Details</button>
        <button className="btn btn-danger w-50">Book Now</button>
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
  {/* end gallery */}
  </div>
</>

    )
}