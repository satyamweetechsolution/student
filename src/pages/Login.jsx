import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import logo from "../assets/scolage.svg";
import { sendOtp, resetAuthState } from "@/redux/slices/SignInSlice";

const Login = () => {
  const [email, setEmail] = useState("");
  const emailRef = useRef(null); // ✅ ref added

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, success, error } = useSelector(
    (state) => state.studentAuth
  );

  // ✅ Auto focus on input when page loads
  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  const handleSendOtp = (e) => {
    e.preventDefault();

    dispatch(
      sendOtp({
        email,
        reason: "login",
        login_type: "otp",
      })
    );
  };

  useEffect(() => {
    if (success) {
      localStorage.setItem("otpEmail", email);
      dispatch(resetAuthState());
      navigate("/verify-otp");
    }
  }, [success, dispatch, navigate, email]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
        <div className="text-center mb-6">
          <img src={logo} alt="logo" className="h-20 w-20 mx-auto" />
        </div>

        <h2 className="text-2xl font-semibold text-center mb-6">
          Sign In
        </h2>

        <form onSubmit={handleSendOtp} className="space-y-4">
          <input
            ref={emailRef} // ✅ auto focus
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-2 border rounded-lg"
            required
          />

          {error && (
            <p className="text-sm text-red-500 text-center">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-2 rounded-[8px]"
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>

          <p className="text-center text-sm text-gray-500 mt-4">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-indigo-600 font-medium cursor-pointer"
            >
              Sign Up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
