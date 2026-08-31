import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice.js";
import BASE_URL from "../utils/constants";
import { useNavigate } from "react-router-dom";
import { setupListeners } from "@reduxjs/toolkit/query";

const Login = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
    const loginHandler = async () => {
        try {
           const res = await axios.post(BASE_URL + "/login",
               {
                   emailId,
                   password
               },
               {withCredentials:true}
          ); 
          dispatch(addUser(res.data));
          navigate("/");
        }
        catch (err) {
          setError(err?.response?.data || "Something went wrong!!");
        }
  }
      const signupHandler = async () => {
        try {
          const res = await axios.post(
            BASE_URL + "/signup",
            {
              firstName,
              lastName,
              emailId,
              password,
            },
            { withCredentials: true },
          );
          console.log(res.data.data)
          dispatch(addUser(res.data.data));
          navigate("/profile");
        } catch (err) {
          setError(err?.response?.data || "Something went wrong!!");
        }
      };
    return (
      <div className="flex justify-center my-10">
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 flex flex-col items-stretch">
          <legend className="fieldset-legend text-center text-2xl pt-13">
            {isLogin ? "Login" : "Sign-up"}
          </legend>
          {isLogin ? null : (
            <>
              {" "}
              <div>
                <label className="label">First Name </label>
                <input
                  type="text"
                  className="input"
                  value={firstName}
                  placeholder="FirstName"
                  onChange={(e) => {
                    setFirstName(e.target.value);
                  }}
                />
              </div>
              <div>
                <label className="label">Last Name </label>
                <input
                  type="text"
                  className="input"
                  value={lastName}
                  placeholder="LastName"
                  onChange={(e) => {
                    setLastName(e.target.value);
                  }}
                />
              </div>
            </>
          )}

          <div>
            <label className="label">Email </label>
            <input
              type="email"
              className="input"
              value={emailId}
              placeholder="Email"
              onChange={(e) => {
                setEmailId(e.target.value);
              }}
            />
          </div>

          <div className="mt-2">
            <label className="label">Password </label>
            <input
              type="password"
              className="input"
              value={password}
              placeholder="Password"
              onChange={(e) => {
                setPassword(e.target.value);
              }}
            />
          </div>
          <p className="text-red-600">{error}</p>
          <button
            className="btn btn-neutral mt-4"
            onClick={isLogin ? loginHandler : signupHandler}
          >
            {isLogin ? "Login" : "Signup"}
          </button>
          <p className="mt-3.5 cursor-pointer text-emerald-200 text-center" onClick={() => setIsLogin((prev) => !prev)}>
            {isLogin ? "No Account? Create One" : "Already Signed up? Login"}
          </p>
        </fieldset>
      </div>
    );
}

export default Login;