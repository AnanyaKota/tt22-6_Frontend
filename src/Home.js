import axios from "axios";

function Home() {

  const checkBackend = async () => {
    const res = await axios.get("http://localhost:8080/h");
    alert(res.data);
  };

  return (
    <>
      <h2>Home Page</h2>
      <button onClick={checkBackend}>Check Backend</button>
    </>
  );
}

export default Home;