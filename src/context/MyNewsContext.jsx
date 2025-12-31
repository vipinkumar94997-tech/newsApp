import { createContext, useContext, useState } from "react";
import api from "../config/axios";

const MyNewsContext = createContext();

const MyNewsContextProvider = ({ children }) => {
  const [newsApi, setNewsApi] = useState([]);
  const newsApiFetch = async (url = "everything?q=india") => {
    const res = await api.get(`${url}&apiKey=${import.meta.env.VITE_API_KEY}`);
    return res;
  };
  const value = {
    newsApi,
    setNewsApi,
    newsApiFetch,
  };
  return (
    <MyNewsContext.Provider value={value}>{children}</MyNewsContext.Provider>
  );
};

const UseMyNewsContext = () => {
  return useContext(MyNewsContext);
};

export { MyNewsContextProvider, UseMyNewsContext };
