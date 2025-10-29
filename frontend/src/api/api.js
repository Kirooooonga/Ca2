import axios from "axios"

const baseURL = import.meta.env.VITE_API_BASE || "/api"

const client = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json"
  },
  withCredentials: true
})

export default {
  get: (path, config) => client.get(path, config),
  post: (path, data, config) => client.post(path, data, config),
  put: (path, data, config) => client.put(path, data, config),
  delete: (path, config) => client.delete(path, config),
  rawClient: client
}