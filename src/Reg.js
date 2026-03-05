import axios from "axios";
import { useState } from "react";

function Reg() {

  const [data, setData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const changeName = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    try {
      const res = await axios.post(
        "https://tt22-6-backend.onrender.com/register",
        data
      );

      alert(res.data);

    } catch (xyz) {
      alert(xyz.response?.data || "Error");
    }
  };

  return (
    <>
      <h2>Register</h2>

      <input
        onChange={changeName}
        name="username"
        placeholder="username"
      />
      <br /><br />

      <input
        onChange={changeName}
        name="email"
        placeholder="email"
      />
      <br /><br />

      <input
        onChange={changeName}
        name="password"
        placeholder="password"
      />
      <br /><br />

      <button onClick={submit}>register</button>
    </>
  );
}

export default Reg;
