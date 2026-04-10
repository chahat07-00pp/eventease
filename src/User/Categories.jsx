import { useEffect, useState } from "react";
import apiServices, { styleObj } from "../Apiservices/apiServices";
import { Link } from "react-router-dom";
import { HashLoader } from "react-spinners";

export default function Categories(){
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
  {/* gallery */}
  <HashLoader loading={load} cssOverride={styleObj} size={70} color={"red"}/>
  <div className={load?"d-none":""}>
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
            {data?.map((el)=>(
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
  </div>
  {/* end gallery */}
</>

    )
}