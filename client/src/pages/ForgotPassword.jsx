// import React, { useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";

// const ForgotPassword = () => {
//   const [email, setEmail] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const { data } = await axios.post(
//         `${import.meta.env.VITE_BACKEND_URL}/api/user/forgot-password`,
//         { email }
//       );

//       if (data.success) toast.success("Reset link sent to email!");
//       else toast.error(data.message);
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Something went wrong.");
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center h-[80vh]">
//       <h1 className="mb-4 text-2xl font-semibold">Forgot Password</h1>

//       <form onSubmit={handleSubmit} className="w-full max-w-md p-5 bg-white shadow rounded-xl">
//         <input
//           type="email"
//           className="w-full p-3 mb-3 border rounded"
//           placeholder="Enter email"
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />
//         <button
//           type="submit"
//           className="w-full py-2 text-white bg-blue-600 rounded"
//         >
//           Send Reset Link
//         </button>
//       </form>
//     </div>
//   );
// };

// export default ForgotPassword;
