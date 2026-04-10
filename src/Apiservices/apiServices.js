import { db } from "../Firebase";
import { addDoc, collection, getDocs ,getDoc,deleteDoc,updateDoc,doc,query,where} from "firebase/firestore";

export const styleObj={
  display:"block",
  margin:"40vh auto"
}

const categoryCollection = collection(db,"categories");
const userCollection = collection(db,"users");
const packageCollection = collection(db,"packages");
const bookingCollection = collection(db,"bookings");
const queryCollection = collection(db,"queries");
class apiServices{

    //user services
    RegisterUser=(newUser)=>{
        return addDoc(userCollection,newUser);
    } 
    getallUsers=()=>{
      return getDocs(userCollection);
      
  }
    //category services
    addCategory=(newcategory)=>{
        addDoc(categoryCollection,newcategory);
    }
    getCategories= async () => {
        const categorySnapshot = await getDocs(categoryCollection);
        return categorySnapshot.docs.map(doc => doc.data());
      }
    getallCategories=()=>{
        return getDocs(categoryCollection);
    }

    deleteCategory = (id)=>{
        const categoryDoc = doc(db,"categories",id);
        return deleteDoc(categoryDoc);
    };
    getsingleCategory=(id)=>{
        const categoryDoc = doc(db,"categories",id);
        return getDoc(categoryDoc);
    }
    updateCategory = (id,updatedCategory)=>{
        const  categoryDoc = doc(db,"categories",id);
        return updateDoc(categoryDoc,updatedCategory);
      };

      //packages services
      addPackage=(newPackage)=>{
        addDoc(packageCollection,newPackage);
    }
    getallPackages=()=>{
        return getDocs(packageCollection);
    }
    deletePackage = (id)=>{
        const packageDoc = doc(db,"packages",id);
        return deleteDoc(packageDoc);
    };
    getsinglePackage=(id)=>{
        const packageDoc = doc(db,"packages",id);
        return getDoc(packageDoc);
    }
    updatePackage = (id,updatedPackage)=>{
        const  packageDoc = doc(db,"packages",id);
        return updateDoc(packageDoc,updatedPackage);
      };

      getPackagesByCategoryId = async (categoryId) => {
        try {
          const q = query(packageCollection, where("categoryId", "==", categoryId));
          const querySnapshot = await getDocs(q);
          return querySnapshot;
        } catch (error) {
          console.error("Error fetching packages:", error);
          throw error;
        }
      };

      //booking services
      addBooking=(newBooking)=>{
        return addDoc(bookingCollection,newBooking);
    }

    getallBookings=()=>{
      return getDocs(bookingCollection);
  }
   
       getBookingsByUserId = async (userId) => {
      try {
        const q = query(bookingCollection, where("userId", "==", userId));
        const querySnapshot = await getDocs(q);
        return querySnapshot;
      } catch (error) {
        console.error("Error fetching bookings:", error);
        throw error;
      }
    }; 

    updateBookingStatus=(id,updatedBooking)=>{
      const bookingDoc=doc(db,"bookings",id);
      return updateDoc(bookingDoc,updatedBooking);
      };

    //query services
    addQuery=(newquery)=>{
      addDoc(queryCollection,newquery);
  }
  getallQueries=()=>{
    return getDocs(queryCollection);
  }
  }

export default new apiServices