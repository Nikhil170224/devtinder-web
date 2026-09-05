import { useDispatch } from "react-redux";
import BASE_URL from "../utils/constants";
import { removeUserFromFeed } from "../utils/feedSlice.js"
import axios from "axios";

const UserCard = ({ user, isfeed }) => {
  const { _id, firstName, lastName, age, gender, photoUrl, about } = user;
  const dispatch = useDispatch();
  const handleSendRequest = async (status, _id) => {
    try {
      const res = await axios.post(BASE_URL + "/request/send/" + status + "/" + _id, {}, { withCredentials: true });
      console.log(res);
      dispatch(removeUserFromFeed(_id));
    } 
    catch (err) {
      console.error(err.message);
    }
  }

    return (
      <div className="flex justify-center my-10">
        <div className="card bg-black w-96 shadow-sm p-2">
          <figure>
            <img src={photoUrl} alt="profilePicture" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{firstName + " " + lastName}</h2>
            {age && gender && <h3>{age + " years  " + gender} </h3>}
            <p>{about}</p>
            {
              isfeed && (<div className="card-actions justify-center">
              <button
                className="btn btn-primary"
                onClick={() => handleSendRequest("ignored", _id)}
              >
                Ignore
              </button>
              <button
                className="btn btn-primary"
                onClick={() => handleSendRequest("interested", _id)}
              >
                Interested
              </button>
            </div>)
            }
            
          </div>
        </div>
      </div>
    );
}

export default UserCard;