import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
const api = axios.create({
  baseURL: baseURL + '/api',
  response: axios.get("http://localhost:8080/api/endpoint")


  

  

})

export default api
