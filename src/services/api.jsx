import axios from "axios";

const API = axios.create({
  baseURL: "https://localhost:44323/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});
export const getCountryList = async () => {
  const res = await API.get("/get-country-list");
  return res.data;
};
export const registerUser = async (payload) => {
  const res = await API.post("/register", payload);
  return res.data;
};
export const verifyOtpApi = async (payload) => {
  const res = await API.post("/verify-otp", payload);
  return res.data;
};
export const loginUser = async (payload) => {
  const res = await API.post("/login", payload);
  return res.data;
};
export const getToken = async (payload) => {
  const res = await API.get("/gettoken", {
    params: payload,
  });
  return res.data;
};

export const dashboard = async () => {
  const token = localStorage.getItem("token");

  const res = await API.get("/dashboard", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};
export const updateProfile = async (payload) => {
  const token = localStorage.getItem("token");

  const res = await API.post("/update-profile", payload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};
export const depositHistory = async (payload) => {
  const token = localStorage.getItem("token");

  const res = await API.get("/deposit-history", {
    params: payload,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const getPackages = async (payload) => {
  const token = localStorage.getItem("token");

  const res = await API.get("/get-packages", {
    params: payload,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};
export const purchaseHistory = async (payload) => {
  const token = localStorage.getItem("token");
  const res = await API.get("/purchase-history", {
    params: payload,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};
export default API;
