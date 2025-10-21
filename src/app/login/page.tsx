import Link from "next/link";

const Login = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2 style={{ color: "pink" }}>login page</h2>

      <input placeholder="username" style={{ margin: "5px", padding: "5px", border: "1px solid pink", borderRadius: "4px", outline: "none" }} />
      <br />

      <input placeholder="password" style={{ margin: "5px", padding: "5px", border: "1px solid pink", borderRadius: "4px", outline: "none" }} />
      <br />

      <Link href="/home">
        <button style={{ background: "pink", border: "1px solid pink", borderRadius: "4px", padding: "5px 10px", cursor: "pointer" }}>
          masuk
        </button>
      </Link>
    </div>
  );
};

export default Login;
