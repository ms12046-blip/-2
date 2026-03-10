import {useUsers} from "../../context/UsersContext";
import {useMemo, useState} from "react";
import UserCard from "../UserCard/UserCard";

function HomePage(){
  const{users, search, setSearch}=useUsers();
  const[maxAge, setMaxAge]=useState("");

  const filteredUsers=useMemo(()=>{
    if (!maxAge) return users;
    return users.filter((user)=>user.age <= Number(maxAge));}, [users, maxAge]);

  return(
    <div className="page-container">
      <h1>Users</h1>
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <input
        type="number"
        placeholder="Max age"
        value={maxAge}
        onChange={(e) => setMaxAge(e.target.value)}
      />
      {filteredUsers.length === 0 ? (
        <p>Пользователи не найдены</p>
      ) : (
        <div className="users-grid">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
}

export default HomePage;