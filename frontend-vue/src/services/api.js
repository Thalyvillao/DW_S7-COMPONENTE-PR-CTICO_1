import axios from "axios"

const api = axios.create({
  baseURL: "http://localhost:5173/api", // la URL del backend
})

export default api
