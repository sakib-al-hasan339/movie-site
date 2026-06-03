import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:6100/api",
});

export default API;
