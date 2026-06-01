import axios from "axios";
import { useEffect, useState } from "react";

function Products() {

  const [products, setProducts] = useState([]);

  const [name, setName] = useState("");

  const [price, setPrice] = useState("");

  const [stock, setStock] = useState("");

  const [editId, setEditId] = useState("");

  const token = localStorage.getItem("access");

  // GET PRODUCTS

  const getProducts = () => {

    axios.get(

      "https://student-api-project-drf.onrender.com/products/",

      {

        headers: {

          Authorization: `Bearer ${token}`

        }

      }

    )

    .then((response) => {

      setProducts(response.data);

    })

    .catch((error) => {

      console.log(error);

    });

  };

  useEffect(() => {

    getProducts();

  }, []);

  // ADD PRODUCT

  const addProduct = () => {

    axios.post(

      "https://student-api-project-drf.onrender.com/products/",

      {

        name,
        price,
        stock

      },

      {

        headers: {

          Authorization: `Bearer ${token}`

        }

      }

    )

    .then((response) => {

      console.log(response.data);

      getProducts();

      setName("");
      setPrice("");
      setStock("");

    })

    .catch((error) => {

      console.log(error);

    });

  };

  // DELETE PRODUCT

  const deleteProduct = (id) => {

    axios.delete(

      `https://student-api-project-drf.onrender.com/products/${id}/`,

      {

        headers: {

          Authorization: `Bearer ${token}`

        }

      }

    )

    .then((response) => {

      console.log(response.data);

      getProducts();

    })

    .catch((error) => {

      console.log(error);

    });

  };

  // UPDATE PRODUCT

  const updateProduct = (id) => {

    axios.put(

      `https://student-api-project-drf.onrender.com/products/${id}/`,

      {

        name,
        price,
        stock

      },

      {

        headers: {

          Authorization: `Bearer ${token}`

        }

      }

    )

    .then((response) => {

      console.log(response.data);

      getProducts();

      setName("");
      setPrice("");
      setStock("");
      setEditId("");

    })

    .catch((error) => {

      console.log(error);

    });

  };

  return (

    <div

      style={{

        minHeight: "100vh",

        padding: "40px",

        background:
        "linear-gradient(135deg,#141E30,#243B55)",

        fontFamily: "Arial"

      }}

    >

      <div

        style={{

          maxWidth: "1200px",

          margin: "auto"

        }}

      >

        <h1

          style={{

            textAlign: "center",

            color: "white",

            fontSize: "65px",

            marginBottom: "40px"

          }}

        >
          🛒 Products CRUD
        </h1>

        {/* FORM */}

        <div

          style={{

            background: "white",

            padding: "35px",

            borderRadius: "20px",

            marginBottom: "40px",

            boxShadow: "0 10px 30px rgba(0,0,0,0.3)"

          }}

        >

          <h2

            style={{

              marginBottom: "25px",

              color: "#1d3557",

              fontSize: "35px",

              textAlign: "center"

            }}

          >
            ✨ Add New Product
          </h2>

          <input

            type="text"

            placeholder="📦 Enter Product Name"

            value={name}

            onChange={(e) => setName(e.target.value)}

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

            type="number"

            placeholder="💰 Enter Price"

            value={price}

            onChange={(e) => setPrice(e.target.value)}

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

            type="text"

            placeholder="📦 Enter Stock"

            value={stock}

            onChange={(e) => setStock(e.target.value)}

            style={{

              width: "100%",

              padding: "15px",

              marginBottom: "25px",

              borderRadius: "10px",

              border: "1px solid #ccc",

              fontSize: "16px"

            }}

          />

          {

            editId ? (

              <button

                onClick={() => updateProduct(editId)}

                style={{

                  width: "100%",

                  padding: "15px",

                  border: "none",

                  borderRadius: "10px",

                  background:
                  "linear-gradient(to right,#11998e,#38ef7d)",

                  color: "white",

                  fontSize: "18px",

                  cursor: "pointer",

                  fontWeight: "bold"

                }}

              >
                ✏️ Update Product
              </button>

            ) : (

              <button

                onClick={addProduct}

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
                ➕ Add Product
              </button>

            )

          }

        </div>

        {/* PRODUCTS */}

        <div

          style={{

            display: "grid",

            gridTemplateColumns:
            "repeat(auto-fit,minmax(300px,1fr))",

            gap: "25px"

          }}

        >

          {

            products.map((product) => (

              <div

                key={product.id}

                style={{

                  background: "white",

                  padding: "25px",

                  borderRadius: "20px",

                  boxShadow:
                  "0 10px 20px rgba(0,0,0,0.2)"

                }}

              >

                <h2

                  style={{

                    color: "#1d3557",

                    marginBottom: "15px",

                    fontSize: "32px"

                  }}

                >
                  📦 {product.name}
                </h2>

                <p

                  style={{

                    fontSize: "20px",

                    marginBottom: "10px",

                    color: "#444"

                  }}

                >
                  💰 Price: ₹ {product.price}
                </p>

                <p

                  style={{

                    fontSize: "20px",

                    marginBottom: "20px",

                    color: "#444"

                  }}

                >
                  📊 Stock: {product.stock}
                </p>

                <div

                  style={{

                    display: "flex",

                    gap: "10px"

                  }}

                >

                  <button

                    onClick={() => {

                      setEditId(product.id);

                      setName(product.name);

                      setPrice(product.price);

                      setStock(product.stock);

                    }}

                    style={{

                      flex: 1,

                      padding: "12px",

                      border: "none",

                      borderRadius: "10px",

                      background:
                      "linear-gradient(to right,#11998e,#38ef7d)",

                      color: "white",

                      fontWeight: "bold",

                      cursor: "pointer"

                    }}

                  >
                    ✏️ Edit
                  </button>

                  <button

                    onClick={() => deleteProduct(product.id)}

                    style={{

                      flex: 1,

                      padding: "12px",

                      border: "none",

                      borderRadius: "10px",

                      background:
                      "linear-gradient(to right,#cb2d3e,#ef473a)",

                      color: "white",

                      fontWeight: "bold",

                      cursor: "pointer"

                    }}

                  >
                    🗑️ Delete
                  </button>

                </div>

              </div>

            ))

          }

        </div>

      </div>

    </div>

  )

}

export default Products