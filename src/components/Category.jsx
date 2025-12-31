import React from "react";
import { UseMyNewsContext } from "../context/MyNewsContext";

const Category = () => {
  const { newsApiFetch, setNewsApi } = UseMyNewsContext();
  const arr = [
    "business",
    "entertainment",
    "general",
    "health",
    "science",
    "sports",
    "technology",
  ];

  const handleCategory = async (e) => {
    const cat = e.target.value;
    const { data } = await newsApiFetch(`everything?q=${cat}`);
    setNewsApi(data?.articles);
    // console.log(e.target.value);
  };
  return (
    <div className="flex justify-center gap-5 mt-5">
      {arr.map((item, index) => (
        <button
          onClick={handleCategory}
          value={item}
          key={index}
          className="bg-orange-500 py-2 px-5 rounded-2xl text-white text-2xl hover:bg-indigo-800"
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default Category;
