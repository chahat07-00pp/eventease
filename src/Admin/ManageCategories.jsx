import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import apiServices from "../Apiservices/apiServices";
import { toast, ToastContainer } from "react-toastify";



export default function ManageCategories(){
    const[data,setData]=useState([])
    useEffect(() => {
        getCategories();
    }, []);

    const getCategories = async () => {
        const categoryData = await apiServices.getallCategories();
        setData(categoryData.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    };
    const deleteData = async (id) => {
        try {
            await apiServices.deleteCategory(id);
            toast.success("Data deleted successfully",{
                position:"top-center"
            });
        } catch (err) {
            toast.error(err.message);
        }
        getCategories();
    };
    return(
        <>
         {/* contact */}
         <div className="contact">
    <div className="container">
        <div className="row justify-content-end">
            <div className="col-md-3">
                <Link to={"/admin/addcategories"}>
                <button className="btn btn-primary mb-5 mt-3">Add Categories</button>
                </Link>
            </div>
        </div>
      <div className="row p-5 " style={{border:"3px solid white",boxShadow:"5px 5px 10px white"}}>
        <div className="col-md-12">
          <div className="titlepage text_align_center">
            <h2>MANAGE CATEGORIES</h2>
          </div>
        </div>
        <div className="col-md-12  mb-5">
        <div>
            <table className="table table-bordred">
                <tr className="bg-light tbrow">
                    <th className="tbrow">Sr No.</th>
                    <th className="tbrow">Category Name</th>
                    <th className="tbrow">Image</th>
                    <th className="tbrow">Edit</th>
                    <th className="tbrow">Delete</th>
                </tr>
                {data?.map((el,index)=>(
                    <>
                    <tr className="tbrow">
                    <th className="tbrow">{index+1}</th>
                    <td className="tbrow">{el?.categoryName}</td>
                    <td className="tbrow">
                    {el.imageUrl ? <img src={el.imageUrl} alt={el.categoryName} style={{height:"100px",width:"200px"}} /> : "No image"}
                    </td>
                    <td className="tbrow">
                    <Link to={`/admin/updatecategory/${el.id}`}>
                        <button className="btn btn-primary">Edit</button>
                        </Link>
                    </td>
                    <td className="tbrow">
                        <button className="btn btn-danger"  onClick={() => deleteData(el.id)}>Delete</button>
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