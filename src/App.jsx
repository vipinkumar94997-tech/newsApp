import React, { useEffect } from "react";
import { UseMyNewsContext } from "./context/MyNewsContext";
import Header from "./components/Header";
import Category from "./components/Category";

const App = () => {
  const { newsApi, setNewsApi, newsApiFetch } = UseMyNewsContext();

  useEffect(() => {
    (async () => {
      const { data } = await newsApiFetch();
      setNewsApi(data?.articles);
    })();
  }, []);
  return (
    <div className="">
      <Header />
      <Category />
      <div className="grid place-items-center lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 mt-5 ml-10 gap-5">
        {newsApi?.map((item, index) => {
          if (!item?.urlToImage) return null;
          return (
            <div
              key={index}
              className="border w-65.5 grid place-items-center p-2 gap-2"
            >
              <div className="w-50 h-30">
                <img
                  src={item?.urlToImage}
                  alt=""
                  className="w-full h-full aspect-video object-cover"
                />
              </div>
              <h1 className="line-clamp-1">{item?.title}</h1>
              <p className="line-clamp-3">{item?.description}</p>
              <button
                onClick={() => window.open(item?.url, "_blank")}
                className="bg-rose-500 px-5 py-1.5 rounded-2xl text-white hover:bg-indigo-600"
              >
                Read More
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
