import { useState } from "react";
import SearchBar from "./components/SearchBar";
import UserList from "./components/UserList";
import useSearch from "./hooks/userSearch";

const usersData = [
  { id: 1, name: "Harsh" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Priya" },
  { id: 4, name: "Ankit" },
  { id: 5, name: "Sneha" },
];

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const filteredUsers = useSearch(usersData, searchTerm);

  return (
    <div>
      <h2>User Directory</h2>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <UserList users={filteredUsers} />
    </div>
  );
}

export default App;
