import { UseMyNewsContext } from "../context/MyNewsContext";

const Header = () => {
  const { setNewsApi, newsApiFetch } = UseMyNewsContext();

  let timerId;

  const handleSearch = (e) => {
    const searchVal = e.target.value;
    clearTimeout(timerId);
    timerId = setTimeout(async () => {
      const { data } = await newsApiFetch(`everything?q=${searchVal}`);
      console.log(data?.articles);
      setNewsApi(data?.articles);
      // console.log(res);
    }, 1000);
  };
  return (
    <>
      <div
        className="grid grid-cols-2 sm:grid-cols-4 flex justify-between items-center bg-slate-500 py-5 px-10 sticky top-0 z-50
       overflow-hidden"
      >
        <h1 className="text-5xl font-bold">News App</h1>
        <input
          className="w-3/12 py-3 px-5 text-white font-semibold text-2xl border-2 border-black rounded-2xl "
          type="text"
          placeholder="Search news"
          onChange={handleSearch}
        />
      </div>
    </>
  );
};

export default Header;
