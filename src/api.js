import axios from "axios";

export default axios.create({
  baseURL: "https://employee-api.onrender.com/api/",
});