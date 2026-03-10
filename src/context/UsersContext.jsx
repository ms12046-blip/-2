import {createContext,useContext,useEffect,useState} from "react";

const UsersContext=createContext();
export function UsersProvider({children}){
  const[users, setUsers]=useState([]);
  const[search, setSearch]=useState("");
  useEffect(()=>{
    const fetchUsers=async()=>{
      const url= search
        ? `https://dummyjson.com/users/search?q=${search}`
        : "https://dummyjson.com/users";

      const res=await fetch(url);
      const data=await res.json();
      setUsers(data.users);};
    fetchUsers();}, [search]);
  return (
    <UsersContext.Provider value={{ users, search, setSearch }}>
      {children}
    </UsersContext.Provider>
  );
}

export function useUsers() {
  return useContext(UsersContext);
}