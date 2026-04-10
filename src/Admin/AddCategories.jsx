import { serverTimestamp } from "firebase/firestore";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import apiServices from "../Apiservices/apiServices";
import { storage } from "../Firebase";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";
import { getAuth } from "firebase/auth";
import { ClipLoader } from "react-spinners";

export default function AddCategories() {
  const [categoryName, setCategoryName] = useState("");
  const [categoryImage, setCategoryImage] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  
  const addCategory = async (e) => {
    e.preventDefault();
    if (categoryName === "" || !categoryImage) {
      toast.error("All fields are mandatory", {
        position: "top-center"
      });
      return;
    }

    try {
      setLoading(true);
      const existingCategories = await apiServices.getCategories(); // Assuming you have a method to get all categories

      const categoryExists = existingCategories.some(cat => cat.categoryName.toLowerCase() === categoryName.toLowerCase());
      console.log(categoryExists)
      if (categoryExists) {
        toast.error("Same category already exists", {
          position: "top-center"
        });
        setLoading(false);
        return;
      }

      const auth = getAuth();
      const user = auth.currentUser;

      if (!user) {
        toast.error("User not authenticated");
        setLoading(false);
        return;
      }

      const userId = user.uid;
      // --- CLOUDINARY IMAGE UPLOAD START ---
           const formData = new FormData();
           formData.append("file", categoryImage);
           formData.append("upload_preset", "EventEase_upload"); // Replace with your Cloudinary preset

           const cloudName = "dbphf2729"; // Replace with your Cloudinary cloud name

           const res = await axios.post(
               `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
               formData
           );

           const imageUrl = res.data.secure_url;
           // --- CLOUDINARY IMAGE UPLOAD END ---
      let newcategory = {
        categoryName,
        imageUrl,
        status: "Active",
        userId,
        createdAt: serverTimestamp()
      };
      await apiServices.addCategory(newcategory);
      toast.success("Data added successfully", {
        position: "top-center"
      });

      setTimeout(() => {
        setLoading(false);
        nav("/admin/managecategories");
      }, 2000);
    } catch (error) {
      toast.error("Something went wrong", {
        position: "top-center"
      });
      setLoading(false);
      console.log(error);
    }
  };

  return (
    <>
      {loading ? (
        <div className="loader-container">
          <ClipLoader loading={loading} size={150} color="red" />
        </div>
      ) : (
        <div className="contact">
          <div className="container">
            <div className="row justify-content-end">
              <div className="col-md-3">
                <Link to={"/admin/managecategories"}>
                  <button className="btn btn-primary mb-5">Manage Categories</button>
                </Link>
              </div>
            </div>
            <div className="row p-5" style={{ border: "3px solid white", boxShadow: "5px 5px 10px white" }}>
              <div className="col-md-12">
                <div className="titlepage text_align_center">
                  <h2>ADD CATEGORIES</h2>
                </div>
              </div>
              <div className="col-md-6 offset-md-3 mb-5">
                <form id="request" className="main_form" onSubmit={addCategory}>
                  <div className="row">
                    <div className="col-md-12">
                      <label>Category Name</label>
                      <input
                        className="contactus"
                        placeholder="Your Name"
                        type="text"
                        name="Name"
                        value={categoryName}
                        onChange={(e) => { setCategoryName(e.target.value) }}
                      />
                    </div>
                    <div className="col-md-12">
                      <label>Choose Image</label>
                      <input
                        className="contactus"
                        placeholder="Your Email"
                        type="file"
                        name="email"
                        onChange={(e) => { setCategoryImage(e.target.files[0]) }}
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
      )}
      <ToastContainer />
    </>
  );
}
