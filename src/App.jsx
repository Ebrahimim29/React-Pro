import { useState } from "react";
import UsersList from "./Components/UsersList";

const initialUsers = [
  {id: 1,name: "Jamil Iraji",email: "JamilIraji@gmail.com"},
  {id: 2,name: "Mohammad Derafshi",email: "MohammadDerafshi@gmail.com"},
  {id: 3,name: "Nader Sedaghat",email: "NaderSedaghat@gmail.com"},
  {id: 4,name: "Younes Abbasi",email: "Younes Abbasi@gmail.com"},
  {id: 5,name: "Hashem Godarzi",email: "HashemGodarzi@gmail.com"},
  {id: 6,name: "Sohrab Bigleri",email: "SohrabBigleri@gmail.com"},
  {id: 7,name: "Kazem Esmaeili",email: "KazemEsmaeili@gmail.com"},
  {id: 8,name: "Farhad Jam",email: "FarhadJam@gmail.com"},
]

const App = () => {

  const [users, setUsers] = useState(initialUsers);
  const addUser = (user) => {
    setUsers([...users, user])
  }
  const deleteUser = (id) => {
    setUsers(users.filter((user)=>user.id !== id))
  }

  return (
    <div className="bg-amber-600 p-4 rounded-lg shadow">
      <h1 className="text-2xl font-bold text-green-700">سامانه مدیریت کاربران</h1>    
      <UsersList users={users}/>
    </div>
  );
};

export default App;