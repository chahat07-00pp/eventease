import { useEffect, useState } from "react"
import { useParams } from "react-router-dom";
import apiServices, { styleObj } from "../Apiservices/apiServices";
import { HashLoader } from "react-spinners";

export default function PackageDetails(){
    const[packageData,setPackageData]=useState([]);
    const[categoryData,setCategoryData]=useState([]);
    const { id } = useParams();
  const[load,setLoad]=useState(true);

  setTimeout(() => {
    setLoad(false);
  }, 2000);
  
    useEffect(() => {
        if (id) {
          fetchData();
        }
      }, [id]);
      
      const fetchData = async () => {
        try {
          const packageDoc = await apiServices.getsinglePackage(id);
          const categoriesCollection = await apiServices.getallCategories();
          const categories = categoriesCollection.docs.map(doc => ({ ...doc.data(), id: doc.id }));
    
          if (packageDoc.exists()) {
            const packages = { ...packageDoc.data(), id: packageDoc.id };
            const category = categories.find(cat => cat.id === packages.categoryId);
    
            if (category) {
              packages.categoryName = category.categoryName;
            }
    
            setPackageData(packages);
          } else {
            console.error("No such document!");
          }
          setCategoryData(categories);
        } catch (error) {
          console.error("Failed to fetch data", error);
        }
      };
    return(
        <>
         <HashLoader loading={load} cssOverride={styleObj} size={70} color={"red"}/>
         <div className={load?"d-none":""}>
        {/* about */}
        <div className="">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div className="titlepage text_align_center">
                  <h2>Package Details</h2>
                </div>
              </div>
             
                  <div className="col-md-10 offset-md-1">

                <div className="about_img text_align_center">
                  <figure>
                    <img src={packageData?.imageUrl} alt="#" />
                  </figure>
                  <h1 className="mt-5" style={{fontWeight:"bolder",fontSize:"50px"}}>{packageData?.packageName}</h1>
                </div>
              </div>
              <div className="col-md-12 mt-5">
                <div className="row">
                <div className="col-md-4 offset-md-2 mb-5">
                <div className="offset-md-5">
                <img src="/images/rupee.png" style={{height:"150px"}}/>
                <h1 className="text-center" style={{fontFamily:"fantasy",fontWeight:"bolder"}}>{packageData?.price}</h1>
                </div>
                </div>
                <div className="col-md-4">
                <div className="offset-md-5">
                <img src="/images/menu.png" style={{height:"150px"}}/>
                <h1 className="text-center" style={{fontFamily:"fantasy",fontWeight:"bolder"}}>{packageData?.categoryName}</h1>
                </div>
                </div>
                <div className="col-md-4 offset-md-2">
                <div className="offset-md-5">
                <img src="/images/new-features.png" style={{height:"150px"}}/>
                <h1 className="text-center" style={{fontFamily:"fantasy",fontWeight:"bolder"}}>
                  {packageData?.features}
                </h1>
                </div>
                </div>
                <div className="col-md-4">
                <div className="offset-md-5">
                <img src="/images/bio.png" style={{height:"150px"}}/>
                <h1 className="text-center" style={{fontFamily:"fantasy",fontWeight:"bolder"}}>{packageData?.description}</h1>
                </div>
                </div>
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