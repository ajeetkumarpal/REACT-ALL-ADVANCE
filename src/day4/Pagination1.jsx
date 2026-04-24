import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Pagination1 = () => {
  const [allData, setAllData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
    //id
  const {id}= useParams();
  console.log("id",id);

  const noOfItem = 20;

  useEffect(() => {
    const dataFetch = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          "https://jsonplaceholder.typicode.com/todos/"
        );
        setAllData(res.data);
      } catch (err) {
        console.log("error in data fetching", err);
      } finally {
        setLoading(false);
      }
    };
    dataFetch();
  }, []);

  // ✅ Derived data (standard way)
  const showData = allData.slice(
    (currentPage - 1) * noOfItem,
    currentPage * noOfItem
  );

  // ✅ Handlers
  const prevHandler = () => {
    if (currentPage === 1) return;
    setCurrentPage((prev) => prev - 1);
  };

  const nextHandler = () => {
    if (currentPage * noOfItem >= allData.length) return;
    setCurrentPage((prev) => prev + 1);
  };

  // ✅ Loading fix
  if (loading)
    return (
      <span className="block text-center text-gray-700 font-semibold">
        Loading...
      </span>
    );

  return (
    <div>
      {/* ✅ Flex layout */}
      <div className="flex flex-wrap gap-4 justify-center py-3">
        {showData.map((item) => (
          <div key={item.id} className="w-[23%] border px-4 py-2">
            {item.title}
          </div>
        ))}
      </div>

      {/* ✅ Buttons */}
      <div className="flex justify-center gap-10">
        <button
          className="px-4 py-2 bg-gray-300"
          onClick={prevHandler}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        <button
          className="px-4 py-2 bg-gray-300"
          onClick={nextHandler}
          disabled={currentPage * noOfItem >= allData.length}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination1;