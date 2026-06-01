import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  const logoutUser = () => {

    localStorage.removeItem("access");

    localStorage.removeItem("refresh");

    navigate("/login");

  };

  return (

    <div

      style={{

        minHeight: "100vh",

        display: "flex",

        justifyContent: "center",

        alignItems: "center",

        background:
        "linear-gradient(135deg,#134E5E,#71B280)"

      }}

    >

      <div

        style={{

          width: "500px",

          background: "white",

          padding: "60px",

          borderRadius: "25px",

          boxShadow: "0 10px 40px rgba(0,0,0,0.3)",

          textAlign: "center"

        }}

      >

        <h1

          style={{

            fontSize: "55px",

            color: "#1d3557",

            marginBottom: "20px"

          }}

        >
          Dashboard
        </h1>

        <h2

          style={{

            color: "#444",

            marginBottom: "25px",

            fontSize: "40px"

          }}

        >
          Welcome to Dashboard
        </h2>

        <p

          style={{

            color: "#1d3557",

            fontSize: "28px",

            marginBottom: "40px",

            fontWeight: "bold"

          }}

        >
          Welcome admin 👋
        </p>

        <button

          onClick={() => navigate("/products")}

          style={{

            width: "100%",

            padding: "16px",

            border: "none",

            borderRadius: "10px",

            background:
            "linear-gradient(to right,#0f2027,#203a43)",

            color: "white",

            fontSize: "20px",

            cursor: "pointer",

            fontWeight: "bold",

            marginBottom: "25px"

          }}

        >
          Go To Products
        </button>

        <button

          onClick={logoutUser}

          style={{

            width: "100%",

            padding: "16px",

            border: "none",

            borderRadius: "10px",

            background:
            "linear-gradient(to right,#cb2d3e,#ef473a)",

            color: "white",

            fontSize: "20px",

            cursor: "pointer",

            fontWeight: "bold"

          }}

        >
          Logout
        </button>

      </div>

    </div>

  )

}

export default Dashboard