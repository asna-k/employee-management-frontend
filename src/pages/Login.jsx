import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const loginUser = () => {

    axios.post(
      "https://student-api-project-drf.onrender.com/token/",
      {
        username,
        password
      }
    )

    .then((response) => {

      localStorage.setItem(
        "access",
        response.data.access
      );

      localStorage.setItem(
        "refresh",
        response.data.refresh
      );

      navigate("/dashboard");

    })

    .catch((error) => {

      console.log(error);

    });

  };

  return (

    <div

      style={{

        minHeight: "100vh",

        display: "flex",

        justifyContent: "center",

        alignItems: "center",

        background:
        "linear-gradient(135deg,#0f2027,#203a43,#2c5364,#71b280)"

      }}

    >

      <div

        style={{

          width: "420px",

          background: "white",

          padding: "50px",

          borderRadius: "25px",

          boxShadow: "0 10px 40px rgba(0,0,0,0.3)",

          textAlign: "center"

        }}

      >

        <h1

          style={{

            fontSize: "55px",

            color: "#1d3557",

            marginBottom: "10px"

          }}

        >
          Login
        </h1>

        <p

          style={{

            color: "gray",

            marginBottom: "35px",

            fontSize: "20px"

          }}

        >
          JWT Authentication System
        </p>

        <input

          type="text"

          placeholder="Enter Username"

          onChange={(e) => setUsername(e.target.value)}

          style={{

            width: "100%",

            padding: "15px",

            marginBottom: "20px",

            borderRadius: "10px",

            border: "1px solid #ccc",

            fontSize: "16px"

          }}

        />

        <input

          type="password"

          placeholder="Enter Password"

          onChange={(e) => setPassword(e.target.value)}

          style={{

            width: "100%",

            padding: "15px",

            marginBottom: "25px",

            borderRadius: "10px",

            border: "1px solid #ccc",

            fontSize: "16px"

          }}

        />

        <button

          onClick={loginUser}

          style={{

            width: "100%",

            padding: "15px",

            border: "none",

            borderRadius: "10px",

            background:
            "linear-gradient(to right,#1d4350,#2b5876)",

            color: "white",

            fontSize: "18px",

            cursor: "pointer",

            fontWeight: "bold"

          }}

        >
          Login
        </button>

        <p

          style={{

            marginTop: "30px",

            color: "gray",

            fontSize: "18px"

          }}

        >
          Don't have an account?
        </p>

        <p

          onClick={() => navigate("/")}

          style={{

            marginTop: "10px",

            color: "#1d3557",

            fontWeight: "bold",

            cursor: "pointer",

            fontSize: "20px"

          }}

        >
          Create Account
        </p>

      </div>

    </div>

  )

}

export default Login