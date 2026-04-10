import { serverTimestamp } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import apiServices from "../Apiservices/apiServices";
import { storage } from "../Firebase";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios"
import { getAuth } from "firebase/auth";


export default function UpdateCategory(){
  const[categoryName,setCategoryName]=useState("");
  const[categoryImage,setCategoryImage]=useState("");
  const nav = useNavigate()
  const [prevImageUrl, setPrevImageUrl] = useState("");
  const param = useParams();
  const id = param.id;
  
  useEffect(() => {
      getPrevData();
  }, []);
  const getPrevData = async () => {
      try {
          const prevData = await apiServices.getsingleCategory(id);
          setCategoryName(prevData.data().categoryName);
          setPrevImageUrl(prevData.data().imageUrl); // Set previous image URL
      } catch (err) {
          console.log(err.message);
      }
  };
  const updateCategoryData = async (e) => {
      e.preventDefault();

      let imageUrl = prevImageUrl;

      // If a new image is uploaded, update the image URL
      
            if (categoryImage) {
              const formData = new FormData();
              formData.append("file", categoryImage);
              formData.append("upload_preset", "eventPlanner_upload");

              const cloudName = "dwjlelerj";

              const res = await axios.post(
                `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
                formData
              );

              
              imageUrl = res.data.secure_url;
            }

      const updatedCategory = {
          categoryName,
          imageUrl // Update the book details with the new or previous image URL
      };

      try {
          await apiServices.updateCategory(id, updatedCategory);
          toast.success("Data updated successfully");
         setTimeout(() => {
          nav("/admin/managecategories")
         }, 2000);
      } catch (err) {
          toast.error(err.message);
      }
  };
    return(
        <>
         {/* contact */}
         <div className="contact">
    <div className="container">
        <div className="row justify-content-end">
            <div className="col-md-3">
                <Link to={"/admin/managecategories"}>
                <button className="btn btn-primary mb-5">Manage Categories</button>
                </Link>
            </div>
        </div>
      <div className="row p-5 " style={{border:"3px solid white",boxShadow:"5px 5px 10px white"}}>
        <div className="col-md-12">
          <div className="titlepage text_align_center">
            <h2>UPDATE CATEGORIES</h2>
          </div>
        </div>
        <div className="col-md-6 offset-md-3 mb-5">
          <form id="request" className="main_form" onSubmit={updateCategoryData}>
            <div className="row">
              <div className="col-md-12">
                <label>Category Name</label>
                <input
                  className="contactus"
                  placeholder="Your Name"
                  type="text"
                  name="Name"
                   value={categoryName}
                   onChange={(e)=>{setCategoryName(e.target.value)}}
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
                  placeholder="Your Email"
                  type="file"
                  name="email"
                  onChange={(e)=>{setCategoryImage(e.target.files[0])}}
                />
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
  {/* contact */}
  <ToastContainer/>
        </>
    )
}