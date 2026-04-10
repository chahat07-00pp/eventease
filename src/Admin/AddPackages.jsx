import { serverTimestamp } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import apiServices from "../Apiservices/apiServices";
import { storage } from "../Firebase";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios"
import { getAuth } from "firebase/auth";
import { ClipLoader } from "react-spinners";

export default function AddPackages(){
  const [packageName, setPackageName] = useState("");
  const [packageImage, setPackageImage] = useState("");
  const[price,setPrice]=useState("");
  const[categoryId,setCategoryId]=useState("");
  const[features,setFeatures]=useState("")
  const[description,setDescription]=useState("")
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  const[data,setData]=useState([])
    useEffect(() => {
        getCategories();
    }, []);

    const getCategories = async () => {
        const categoryData = await apiServices.getallCategories();
        setData(categoryData.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    };
  const addPackage = async (e) => {
    e.preventDefault();
    if (packageName === "" || !packageImage || price==="" || categoryId==="" || features==="" || description==="") {
      toast.error("All fields are mandatory", {
        position: "top-center"
      });
      return;
    }

    try {
      setLoading(true);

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
           formData.append("file",packageImage);
           formData.append("upload_preset", "EventEase_upload"); // Replace with your Cloudinary preset

           const cloudName = "dbphf2729"; // Replace with your Cloudinary cloud name

           const res = await axios.post(
               `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
               formData
           );

           const imageUrl = res.data.secure_url;
           // --- CLOUDINARY IMAGE UPLOAD END ---
      let newPackage = {
        packageName,
        imageUrl,
        categoryId,
        price,
        features,
        description,
        status: "Active",
        userId,
        createdAt: serverTimestamp()
      };
       apiServices.addPackage(newPackage);
      toast.success("Data added successfully", {
        position: "top-center"
      });

      setTimeout(() => {
        setLoading(false);
        nav("/admin/managepackages");
      }, 2000);
    } catch (error) {
      toast.error("Something went wrong", {
        position: "top-center"
      });
      setLoading(false);
      console.log(error);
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
            <h2>ADD PACKAGES</h2>
          </div>
        </div>
        <div className="col-md-6 offset-md-3 mb-5">
          <form id="request" className="main_form" onSubmit={addPackage}>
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