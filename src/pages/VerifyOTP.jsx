import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login, resetAuthState } from "@/redux/slices/SignInSlice";

const VerifyOTP = () => {
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const inputsRef = useRef([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.studentAuth);

  const email = localStorage.getItem("otpEmail");

  // ✅ Auto focus first input
  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  const handleOtpChange = (value, index) => {
    if (isNaN(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto move to next input
    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();

    const enteredOtp = otp.join("");

    if (enteredOtp.length !== 6) {
      alert("Please enter valid 6 digit OTP");
      return;
    }

    dispatch(
      login({
        email,
        otp: enteredOtp,
        login_type: "otp",
      })
    )
      .unwrap()
      .then((res) => {
        localStorage.setItem("uuid", res.uuid);
        localStorage.setItem("userId", res.user_id);
        localStorage.removeItem("otpEmail");

        dispatch(resetAuthState());
        navigate("/dashboard");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Verify OTP
        </h2>

        <form onSubmit={handleVerifyOtp}>
          <div className="flex justify-center gap-2 mb-4">
            {otp.map((item, index) => (
              <input
                key={index}
                ref={(el) => (inputsRef.current[index] = el)}
                type="text"
                maxLength="1"
                value={item}
                onChange={(e) =>
                  handleOtpChange(e.target.value, index)
                }
                className="w-12 h-12 text-xl text-center border rounded-lg"
              />
            ))}
          </div>

          {error && (
            <p className="text-red-500 text-center mb-4">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 rounded-[8px]"
            disabled={loading}
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VerifyOTP;
