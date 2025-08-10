import axios from "axios";

let baseURL = `https://apidev.redcliffelabs.com`;
if (process.env.API_URL) {
  baseURL = `${process.env.API_URL}`;
}
const AXIOS = axios.create({
  baseURL: baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default AXIOS;