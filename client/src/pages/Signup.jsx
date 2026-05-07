import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";


export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const gmailRegex = /^[a-z0-9._%+-]+@gmail\.com$/;

  if (!gmailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Only Gmail accounts are allowed",
    });
  }



  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/register", form);

      if (res.data.success) {
        await api.post("/otp/send", { email: form.email });
        navigate("/verify", { state: { email: form.email } });
      }
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };



  return (
    <form onSubmit={submit}>
      <h2>Signup</h2>
      <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
      <input type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
      <button>Register</button>
    </form>
  );
}
