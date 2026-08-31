import { useDispatch, useSelector } from "react-redux";
import BASE_URL from "../utils/constants";
import { addRequests, removeRequest } from "../utils/requestsSlice.js";
import { useEffect } from "react";
import axios from "axios";

const Requests = () => {
    const requests = useSelector((store) => store.requests);
  const dispatch = useDispatch();
  const requestReview = async (status, id) => {
    try {
      const res = await axios.post(BASE_URL + "/request/review/" + status + "/" + id, {}, { withCredentials: true });
      console.log(res.data.data);
      dispatch(removeRequest(id));
    }
    catch (err) {
      res.send(err.message)
    }
    
    
  }
    const getRequests = async () => {
        if (requests.length > 0) return;
        const res = await axios.get(BASE_URL + "/user/request/received", { withCredentials: true });
        dispatch(addRequests(res.data.Connection_Request));
    }

    useEffect(() => {
        getRequests();
    }, []);
    if (!requests || requests.length === 0) {
        return (
            <div className="flex justify-center my-10">
                <h1 className="font-bold text-2xl">No requests Found</h1>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center my-6 gap-4">
            {" "}
            {/* ✅ flex-col so cards stack vertically */}
            <h1 className="font-bold text-2xl">Requests, Not answered Yet.</h1>
            {requests.map((request) => {
                const { _id, firstName, lastName, age, gender, about, photoUrl } =
                request.FromUserId; // ✅ _id as key

                return (
                  <div
                    key={_id} // ✅ unique key for each card
                    className="card card-side bg-base-300 shadow-md w-2/3 items-center"
                  >
                    <figure className="p-4">
                      <img
                        src={
                          photoUrl ||
                          "https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
                        }
                        alt={`${firstName} ${lastName}`}
                        className="w-24 h-24 rounded-full object-cover" // ✅ circular profile picture
                      />
                    </figure>

                    <div className="card-body">
                      <h2 className="card-title">
                        {firstName} {lastName}{" "}
                        {/* ✅ actual name instead of placeholder */}
                      </h2>
                      {age && gender && (
                        <p className="text-sm text-gray-400">
                          {age} years •{" "}
                          {gender.charAt(0).toUpperCase() + gender.slice(1)}
                        </p>
                      )}
                      {about && (
                        <p className="text-sm">{about}</p> // ✅ about section
                      )}
                    </div>
                    <div className="card-actions justify-center m-3.5">
                      <button className="btn btn-primary" onClick={() => {
                        requestReview("accepted",request._id)
                      }}>Accept</button>
                      <button className="btn btn-primary" onClick={() => {
                        requestReview("rejected", request._id)
                      }}>Reject</button>
                    </div>
                  </div>
                );
            })}
        </div>
    );
}

export default Requests;