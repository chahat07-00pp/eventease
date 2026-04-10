import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import apiServices from "../Apiservices/apiServices";
import { toast, ToastContainer } from "react-toastify";


export default function ManagePackages(){
    const[data,setData]=useState([])
    useEffect(() => {
        getPackages();
    }, []);

    const getPackages = async () => {
        try {
            const categoryCollection = await apiServices.getallCategories();
            const packageCollection = await apiServices.getallPackages();
    
            const categories = categoryCollection.docs.map(doc => ({ ...doc.data(), id: doc.id }));
            const packages = packageCollection.docs.map(doc => ({ ...doc.data(), id: doc.id }));
    
            const joinedData = packages.map(packageData => {
                const categoryData = categories.find(category => category.id === packageData.categoryId);
                return {
                    ...packageData,
                    category: categoryData
                };
            });
    
            setData(joinedData);
        } catch (error) {
            console.error("Error fetching bookings:", error);
        }
    };
    const deleteData = async (id) => {
        try {
            await apiServices.deletePackage(id);
            toast.success("Data deleted successfully",{
                position:"top-center"
            });
        } catch (err) {
            toast.error(err.message);
        }
        getPackages();
    };
    return(
        <>
         {/* contact */}
         <div className="contact">
    <div className="container">
        <div className="row justify-content-end">
            <div className="col-md-3">
                <Link to={"/admin/addpackages"}>
                <button className="btn btn-primary mb-5 mt-3">Add Packages</button>
                </Link>
            </div>
        </div>
      <div className="row p-5 " style={{border:"3px solid white",boxShadow:"5px 5px 10px white"}}>
        <div className="col-md-12">
          <div className="titlepage text_align_center">
            <h2>MANAGE PACKAGES</h2>
          </div>
        </div>
        <div className="col-md-12  mb-5">
        <div>
            <table className="table table-bordred">
                <tr className="bg-light tbrow">
                    <th className="tbrow">Sr No.</th>
                    <th className="tbrow">Name</th>
                    <th className="tbrow">Image</th>
                    <th className="tbrow">Price</th>
                    <th className="tbrow">Category</th>
                    <th className="tbrow">Features</th>
                    <th className="tbrow">Description</th>
                    <th className="tbrow">Edit</th>
                    <th className="tbrow">Delete</th>
                </tr>
              {data?.map((el,index)=>(
                <>
                  <tr className="tbrow">
                    <th className="tbrow">{index+1}</th>
                    <td className="tbrow">{el?.packageName}</td>
                    <td className="tbrow">
                    {el.imageUrl ? <img src={el.imageUrl} alt={el.categoryName} width="100%" height={300} /> : "No image"}
                    </td>
                    <td className="tbrow">{el?.price}</td>
                    <td className="tbrow">{el?.category?.categoryName}</td>
                    <td className="tbrow">{el?.features}</td>
                    <td className="tbrow">{el?.description}</td>
                    <td className="tbrow">
                    <Link to={`/admin/updatepackages/${el.id}`}>
                        <button className="btn btn-primary">Edit</button>
                        </Link>
                    </td>
                    <td className="tbrow">
                        <button className="btn btn-danger" onClick={() => deleteData(el.id)}>Delete</button>
                    </td>
                </tr>
                </>
              ))}
            </table>
        </div>
        </div>
      </div>
    </div>
  </div>
  {/* contact */}
  <ToastContainer/>
        </>
    )
}