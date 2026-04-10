import { Link } from "react-router-dom";
import apiServices from "../Apiservices/apiServices";
import { useEffect, useState } from "react";

export default function CustomerQueries() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getQueries();
  }, []);

  const getQueries = async () => {
    const queryData = await apiServices.getallQueries();
    setData(queryData.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  };

  return (
    <>
      <div className="contact">
        <div className="container">
          <div className="row p-5" style={{ border: "3px solid white", boxShadow: "5px 5px 10px white" }}>
            <div className="col-md-12">
              <div className="titlepage text_align_center">
                <h2>CUSTOMER QUERIES</h2>
              </div>
            </div>
            <div className="col-md-12 mb-5">
              <div>
                <table className="table table-bordred">
                  <thead>
                    <tr className="bg-light tbrow">
                      <th className="tbrow">Sr No.</th>
                      <th className="tbrow">Name</th>
                      <th className="tbrow">Email</th>
                      <th className="tbrow">Subject</th>
                      <th className="tbrow">Message</th>
                      <th className="tbrow">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data?.map((el, index) => (
                      <tr className="tbrow" key={el.id}>
                        <th className="tbrow">{index + 1}</th>
                        <td className="tbrow">{el?.name}</td>
                        <td className="tbrow">{el?.email}</td>
                        <td className="tbrow">{el?.subject}</td>
                        <td className="tbrow">{el?.message}</td>
                        <td className="tbrow">
                          <a
                            href={`mailto:${el?.email}?subject=Re: ${encodeURIComponent(el?.subject)}&body=Dear ${encodeURIComponent(el?.name)},%0D%0A%0D%0A`} 
                            className="btn btn-primary"
                          >
                            Reply
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
