import { useEffect, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';

import { Link, useNavigate, useParams } from "react-router-dom";
import apiServices from "../Apiservices/apiServices";

export default function ApprovedBookings() {
    const nav = useNavigate();
    const [bookingData, setBookingData] = useState([]);
    const { id } = useParams();

    useEffect(() => {
        getBookings();
    }, []);

    const getBookings = async () => {
        try {
            const packageCollection = await apiServices.getallPackages();
            const bookingCollection = await apiServices.getallBookings();
            const userCollection = await apiServices.getallUsers();

            const packages = packageCollection.docs.map(doc => ({ ...doc.data(), id: doc.id }));
            const bookings = bookingCollection.docs.map(doc => ({ ...doc.data(), id: doc.id }));
            const users = userCollection.docs.map(doc => ({ ...doc.data(), id: doc.id }));

            const joinedData = bookings.map(booking => {
                const packageData = packages.find(pack => pack.id === booking.packageId);
                const user = users.find(usr => usr.uid === booking.userId);
                return {
                    ...booking,
                    packageData,
                    user
                };
            });
            const approvedBookings = joinedData.filter(booking => booking.status === "Approved");
            setBookingData(approvedBookings);
        } catch (error) {
            console.error("Error fetching bookings:", error);
        }
    };

    const updateStatus = async (id, newStatus) => {
        const updatedBooking = {
            status: newStatus
        };

        try {
            await apiServices.updateBookingStatus(id, updatedBooking);
            toast.success("Booking status updated", {
                position: "top-center"
            });
        } catch (err) {
            toast.error(err.message);
        }
    };

    return (
        <>
            <div className="contact">
                <div className="container">
                    <div className="row justify-content-end">
                        <div className="col-md-2">
                            <Link to={"/admin/managebookings"}>
                                <button className="btn btn-primary mb-5 mt-3">Pending Bookings</button>
                            </Link>
                        </div>
                        <div className="col-md-2">
                            <Link to={"/admin/rejectedbookings"}>
                                <button className="btn btn-danger mb-5 mt-3">Rejected Bookings</button>
                            </Link>
                        </div>
                    </div>
                    <div className="row p-5" style={{ border: "3px solid white", boxShadow: "5px 5px 10px white" }}>
                        <div className="col-md-12">
                            <div className="titlepage text_align_center">
                                <h2>APPROVED BOOKINGS</h2>
                            </div>
                        </div>
                        <div className="col-md-12 mb-5">
                            {bookingData.length > 0 ? (
                                <table className="table table-bordered">
                                    <thead>
                                        <tr className="bg-light tbrow">
                                            <th className="tbrow">Sr No.</th>
                                            <th className="tbrow">Package Details</th>
                                            <th className="tbrow">Image</th>
                                            <th className="tbrow">User Details</th>
                                            <th className="tbrow">Booking Details</th>
                                            <th className="tbrow">Status</th>
                                            <th className="tbrow">Reject</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {bookingData.map((el, index) => (
                                            <tr className="tbrow" key={el.id}>
                                                <td className="tbrow">{index + 1}</td>
                                                <td className="tbrow">
                                                    <ul>
                                                        <li><span className="text-light">Name:</span> {el?.packageData?.packageName}</li>
                                                        <li><span className="text-light">Price:</span> Rs.{el?.packageData?.price}</li>
                                                        <li><span className="text-light">Features:</span> {el?.packageData?.features}</li>
                                                        <li><span className="text-light">Description:</span> {el?.description}</li>
                                                    </ul>
                                                </td>
                                                <td className="tbrow">
                                                    <img src="/images/g9.jpg" height={300} width={300} alt="Package" />
                                                </td>
                                                <td className="tbrow">
                                                    <ul>
                                                        <li><span className="text-light">Name:</span> {el?.user?.name}</li>
                                                        <li><span className="text-light">Email:</span> {el?.user?.email}</li>
                                                        <li><span className="text-light">Contact:</span> {el?.user?.contact}</li>
                                                        <li><span className="text-light">Address:</span> {el?.user?.address}</li>
                                                    </ul>
                                                </td>
                                                <td className="tbrow">
                                                    <ul>
                                                        <li><span className="text-light">Start Date:</span> {el?.startDate}</li>
                                                        <li><span className="text-light">End Date:</span> {el?.endDate}</li>
                                                    </ul>
                                                </td>
                                                <td className="tbrow">{el?.status}</td>
                                                <td className="tbrow">
                                                    <button className="btn btn-danger" onClick={() => updateStatus(el.id, 'Rejected')}>Reject</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div className="text-center text-light">
                                    <h4>No data available</h4>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </>
    );
}
