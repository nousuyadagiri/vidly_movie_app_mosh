import Axios from "axios";
import logger from "./logService";
import { toast } from "react-toastify";

// handling unexpected errors
Axios.interceptors.response.use(null, (error) => {
  const expectedError =
    error.response &&
    error.response.status >= 400 &&
    error.response.status < 500;

  if (!expectedError) {
    logger.log(error);
    toast.error("An unexpected error occurred");
  }
  return Promise.reject(error);
});

 function setJwt(jwt) {
  Axios.defaults.headers.common["x-auth-token"] = jwt;
}

export default {
  get: Axios.get,
  put: Axios.put,
  post: Axios.post,
  delete: Axios.delete,
  setJwt,
};
