import axios from "./axiosConfig";
export const createDealerOrder = (payload) =>
  axios.post("/dealers", payload);
