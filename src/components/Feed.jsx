import axios from "axios";
import BASE_URL from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice.js";
import { useEffect } from "react";
import UserCard from "./UserCard";

const Feed = () => {
    const dispatch = useDispatch();
    const feed = useSelector((store)=> store.feed)
    const getFeed = async () => {
        if (feed) return;
        const res = await axios.get(BASE_URL + "/user/feed", { withCredentials: true });
        dispatch(addFeed(res.data.Feed));
    }

    useEffect(() => {
        getFeed();
    },[])
    if (!feed) return;
    if (feed.length <= 0) return (
      <div className="flex justify-center items-center my-15 text-2xl">
        <h1>No More User Found!</h1>
      </div>
    );
    return (
      <div className="py-8 pb-20">
            {
                feed.map((f) => {
                  return <UserCard key={f._id} user={f} isfeed={true} />;
                })
            }
      </div>
    );
}

export default Feed;