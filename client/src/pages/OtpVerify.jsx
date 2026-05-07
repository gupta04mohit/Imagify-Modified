
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function OtpVerify() {
  const { state } = useLocation();
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const verify = async () => {
    await api.post("/otp/verify", { email: state.email, otp });
    navigate("/login");
  };

  return (
    <div>
      <h2>Verify OTP</h2>
      <input placeholder="Enter OTP" onChange={e=>setOtp(e.target.value)} />
      <button onClick={verify}>Verify</button>
    </div>
  );
}

// export default function OtpVerify() {
//   const { state } = useLocation();
//   const [otp, setOtp] = useState("");
//   const navigate = useNavigate();

//   if (!state?.email) {
//     navigate("/login");
//     return null;
//   }

//   const verify = async () => {
//     try {
//       await api.post("/otp/verify", { email: state.email, otp });
//       alert("OTP verified");
//       navigate("/login");
//     } catch (err) {
//       alert("Invalid OTP");
//     }
//   };

//   return (
//     <div>
//       <h2>Verify OTP</h2>
//       <input onChange={e=>setOtp(e.target.value)} />
//       <button onClick={verify}>Verify</button>
//     </div>
//   );
// }

