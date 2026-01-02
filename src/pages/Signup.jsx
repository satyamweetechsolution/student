// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import scolage from "../assets/scolage.svg";
// import { registerStudent, reset } from "@/redux/slices/SignUpSlice";

// function SignUp() {
//     const dispatch = useDispatch();
//     const navigate = useNavigate();

//     const { isLoading, isSuccess, isError, message, student } = useSelector(
//         (state) => state.student
//     );

//     const [formData, setFormData] = useState({
//         name: "",
//         email: "",
//         mobile: "",
//         gender: "",
//         dob: "",
//         past_ins_name: "",
//         password: "",
//         confirm_pass: "",
//     });

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData({ ...formData, [name]: value });
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();

//         if (formData.password !== formData.confirm_pass) {
//             alert("Password & Confirm Password do not match");
//             return;
//         }

//         dispatch(registerStudent(formData));
//     };

//     useEffect(() => {
//         if (isSuccess && student) {
//             // Store student data in localStorage
//             localStorage.setItem("student", JSON.stringify(student));

//             dispatch(reset());

//             // Redirect to dashboard
//             navigate("/dashboard");
//         }
//     }, [isSuccess, student, dispatch, navigate]);

//     return (
//         <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
//             <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-4">

//                 <div className="flex flex-col items-center mb-6">
//                     <img src={scolage} alt="logo" className="w-20 h-20 mb-3" />
//                     <h2 className="text-2xl font-bold text-indigo-600">Sign Up</h2>
//                 </div>

//                 <form onSubmit={handleSubmit} className="grid gap-3">
//                     <input type="text" name="name" value={formData.name}
//                         onChange={handleChange} placeholder="Full Name"
//                         className="w-full p-3 border rounded-xl" required />

//                     <input type="email" name="email" value={formData.email}
//                         onChange={handleChange} placeholder="Email"
//                         className="w-full p-3 border rounded-xl" required />

//                     <input type="tel" name="mobile" value={formData.mobile}
//                         onChange={handleChange} placeholder="Mobile"
//                         className="w-full p-3 border rounded-xl" required />

//                     <select name="gender" value={formData.gender}
//                         onChange={handleChange} className="w-full p-3 border rounded-xl" required>
//                         <option value="">Select Gender</option>
//                         <option value="Male">Male</option>
//                         <option value="Female">Female</option>
//                         <option value="Other">Other</option>
//                     </select>

//                     <input type="date" name="dob" value={formData.dob}
//                         onChange={handleChange} className="w-full p-3 border rounded-xl" required />

//                     <input type="text" name="past_ins_name" value={formData.past_ins_name}
//                         onChange={handleChange} placeholder="Previous Institute"
//                         className="w-full p-3 border rounded-xl" />

//                     <input type="password" name="password" value={formData.password}
//                         onChange={handleChange} placeholder="Password"
//                         className="w-full p-3 border rounded-xl" required />

//                     <input type="password" name="confirm_pass" value={formData.confirm_pass}
//                         onChange={handleChange} placeholder="Confirm Password"
//                         className="w-full p-3 border rounded-xl" required />

//                     <button type="submit" disabled={isLoading}
//                         className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold">
//                         {isLoading ? "Creating..." : "Create Account"}
//                     </button>

//                     {isError && (
//                         <p className="text-red-500 text-sm text-center">{message}</p>
//                     )}
//                 </form>

//                 <p className="text-center text-sm text-gray-500 mt-4">
//                     Already have an account?
//                     <span className="text-indigo-600 font-medium cursor-pointer">
//                         {" "}Sign In
//                     </span>
//                 </p>
//             </div>
//         </div>
//     );
// }

// export default SignUp;


import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import scolage from "../assets/scolage.svg";
import { registerStudent, reset } from "@/redux/slices/SignUpSlice";

const SignUp = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const nameRef = useRef(null); // ✅ Auto focus

    const { isLoading, isSuccess, isError, message, student } = useSelector(
        (state) => state.student
    );

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        gender: "",
        dob: "",
        past_ins_name: "",
        password: "",
        confirm_pass: "",
    });

    // ✅ Focus first input when page loads
    useEffect(() => {
        nameRef.current?.focus();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirm_pass) {
            alert("Password & Confirm Password do not match");
            return;
        }

        dispatch(registerStudent(formData));
    };

    useEffect(() => {
        if (isSuccess && student) {
            localStorage.setItem("student", JSON.stringify(student));
            dispatch(reset());
            navigate("/dashboard");
        }
    }, [isSuccess, student, dispatch, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
            <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-5">

                <div className="flex flex-col items-center mb-6">
                    <img src={scolage} alt="logo" className="w-20 h-20 mb-3" />
                    <h2 className="text-2xl font-bold text-indigo-600">
                        Create Account
                    </h2>
                </div>

                {/* ✅ FORM */}
                <form onSubmit={handleSubmit} className="grid gap-3">

                    <input
                        ref={nameRef}
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Full Name"
                        className="w-full p-3 border rounded-xl"
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email"
                        className="w-full p-3 border rounded-xl"
                        required
                    />

                    <input
                        type="tel"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        placeholder="Mobile Number" 
                        className="w-full p-3 border rounded-xl"
                        required
                    />

                    <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-xl" 
                        required
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>

                    <input
                        type="date"
                        name="dob"
                        value={formData.dob}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-xl"
                        required
                    />

                    <input
                        type="text"
                        name="past_ins_name"
                        value={formData.past_ins_name}
                        onChange={handleChange}
                        placeholder="Previous Institute"
                        className="w-full p-3 border rounded-xl"
                    />

                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Password"
                        className="w-full p-3 border rounded-xl"
                        required
                    />

                    <input
                        type="password"
                        name="confirm_pass"
                        value={formData.confirm_pass}
                        onChange={handleChange}
                        placeholder="Confirm Password"
                        className="w-full p-3 border rounded-xl"
                        required
                    />

                    {/* ✅ ENTER KEY WORKS HERE */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold"
                    >
                        {isLoading ? "Creating..." : "Create Account"}
                    </button>

                    {isError && (
                        <p className="text-red-500 text-sm text-center">{message}</p>
                    )}
                </form>

                <p className="text-center text-sm text-gray-500 mt-4">
                    Already have an account?
                    <span
                        onClick={() => navigate("/login")}
                        className="text-indigo-600 font-medium cursor-pointer"
                    >
                        {" "}Sign In
                    </span>
                </p>
            </div>
        </div>
    );
};

export default SignUp;