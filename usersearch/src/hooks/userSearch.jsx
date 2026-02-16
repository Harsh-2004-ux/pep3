import { useState, useEffect } from "react";

const useSearch = (data, searchTerm) => {
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    const result = data.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredData(result);
  }, [searchTerm, data]);

  return filteredData;
};

export default useSearch;
