import { serverTimestamp } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import apiServices from "../Apiservices/apiServices";
import { storage } from "../Firebase";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios"
import { getAuth } from "firebase/auth";
import { ClipLoader } from "react-spinners";

export default function UpdatePackages(){
  const [packageName, setPackageName] = useState("");
  const [packageImage, setPackageImage] = useState("");
  const[price,setPrice]=useState("");
  const[categoryId,setCategoryId]=useState("");
  const[features,setFeatures]=useState("")
  const[description,setDescription]=useState("")
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  const [prevImageUrl, setPrevImageUrl] = useState("");
  const param = useParams();
  const id = param.id;
  
  const[data,setData]=useState([])
    useEffect(() => {
        getCategories();
        getPrevData();
    }, []);

    const getCategories = async () => {
        const categoryData = await apiServices.getallCategories();
        setData(categoryData.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    };
    const getPrevData = async () => {
      try {
          const prevData = await apiServices.getsinglePackage(id);
          setPackageName(prevData.data().packageName);
          setPrice(prevData.data().price);
          setPrevImageUrl(prevData.data().imageUrl); // Set previous image URL
          setCategoryId(prevData.data().categoryId);
          setFeatures(prevData.data().features);
          setDescription(prevData.data().description);
      } catch (err) {
          console.log(err.message);
      }
  };
  const updatePackageData = async (e) => {
    e.preventDefault();

    let imageUrl = prevImageUrl;

    // If a new image is uploaded, update the image URL
     if (packageImage) {
              const formData = new FormData();
              formData.append("file", packageImage);
              formData.append("upload_preset", "eventPlanner_upload");

              const cloudName = "dwjlelerj";

              const res = await axios.post(
                `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
                formData
              );

              
              imageUrl = res.data.secure_url;
            }

    const updatedPackage = {
        packageName,
        imageUrl ,// Update the book details with the new or previous image URL
        price,
        features,
        categoryId,
        description
    };

    try {
        await apiServices.updatePackage(id, updatedPackage);
        toast.success("Data updated successfully",{
          position:"top-center"
        });
       setTimeout(() => {
        nav("/admin/managepackages")
       }, 2000);
    } catch (err) {
        toast.error(err.message,{
          position:"top-center"
        });
    }
};
    return(
        <>
         {/* contact */}
     {loading? (
      <>
      <div className="loader-container">
          <ClipLoader loading={loading} size={100} color="red" />
        </div>
      </>
     ):(
      <>
          <div className="contact">
    <div className="container">
        <div className="row justify-content-end">
            <div className="col-md-3">
                <Link to={"/admin/managepackages"}>
                <button className="btn btn-primary mb-5">Manage Packages</button>
                </Link>
            </div>
        </div>
      <div className="row p-5 " style={{border:"3px solid white",boxShadow:"5px 5px 10px white"}}>
        <div className="col-md-12">
          <div className="titlepage text_align_center">
            <h2>UPDATE PACKAGES</h2>
          </div>
        </div>
        <div className="col-md-6 offset-md-3 mb-5">
          <form id="request" className="main_form" onSubmit={updatePackageData}>
            <div className="row">
              <div className="col-md-12">
                <label>Package Name</label>
                <input
                  className="contactus"
                  placeholder="Enter Package Name"
                  type="text"
                  name="Name"
                  value={packageName}
                  onChange={(e)=>{setPackageName(e.target.value)}}
                />
              </div>
              {prevImageUrl && (
                <div className="mt-3">
                 <img src={prevImageUrl} alt="Previous Category" className="w-50" />
                <p>Previous Image</p>
                </div>
                )}
              <div className="col-md-12">
                <label>Choose Image</label>
                <input
                  className="contactus"
                  placeholder="Choose Image"
                  type="file"
                  name="email"
                  onChange={(e) => { setPackageImage(e.target.files[0]) }}
                />
              </div>
              <div className="col-md-12">
            <label>Choose Category</label>
            <select
                className="contactus"
                name="Name"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
            >
                <option value="" disabled>
                    Choose Category
                </option>
                {data?.map((el) => (
                    <option key={el?.id} value={el?.id}>
                        {el?.categoryName}
                    </option>
                ))}
            </select>
        </div>

              <div className="col-md-12">
                <label>Price</label>
                <input
                  className="contactus"
                  placeholder="Enter Price"
                  type="text"
                  name="Name"
                  value={price}
                  onChange={(e)=>{setPrice(e.target.value)}}
                />
              </div>
              <div className="col-md-12">
                <label>Features Included</label>
                <textarea
                  className="contactus"
                  placeholder="Enter Features included"
                  name="Name"
                  value={features}
                  onChange={(e)=>{setFeatures(e.target.value)}}
                ></textarea>
              </div>
              <div className="col-md-12">
                <label>Description</label>
                <textarea
                  className="contactus"
                  placeholder="Enter Description"
                  name="Name"
                  value={description}
                  onChange={(e)=>{setDescription(e.target.value)}}
                ></textarea>
              </div>

              <div className="col-md-12">
                <button type="submit" className="btn btn-danger btn-lg w-50 offset-md-3">Save</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
  <ToastContainer/>
      </>
     )}
  {/* contact */}
        </>
    )
}