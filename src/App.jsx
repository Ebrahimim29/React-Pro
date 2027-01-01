import { useState } from "react";
import UsersList from "./Components/UsersList";
import UserAdd from "./Components/UserAdd";
import UseMemo from "./Components/UseMemo";
import UseCallBack from "./Components/UseCallBack";


const App = () => {

  const [page, setPage] = useState("users");
  
  return (
    <div>
      <div className="fixed top-0 left-0 h-screen w-full bg-green-200 pr-64 pt-16">Content</div>
      <div className="bg-amber-200 fixed top-0 left-0 h-16 w-full pr-64">Header</div>
      <div className="fixed right-0 h-screen w-64 bg-sky-500">Sidebar</div>

      <h1 className="text-2xl font-bold text-green-700">سامانه مدیریت کاربران</h1>    
      {/* <UsersList/> */}
      <div className="flex justify-center mb-8 gap-4">
        <button onClick={()=>setPage("users")}
         className={`px-6 py-3 rounded font-medium transition-all duration-200 ${
          page === "users" ? "bg-indigo-600 text-white shadow-md" : "bg-gray-200 text-gray-500 hover:bg-green-400"
         }`}>
          کاربران
        </button>
                <button onClick={()=>setPage("posts")}
         className={`px-6 py-3 rounded font-medium transition-all duration-200 ${
          page === "users" ? "bg-indigo-600 text-white shadow-md" : "bg-gray-200 text-gray-500 hover:bg-green-400"
         }`}>
          پست ها
        </button>
      </div>
      <div>
        {page === "users" && <UsersList/>}
        {page === "posts" && <UserAdd/> }
      </div>
      <div className="fixed bottom-0 left-0 right-0 p-4 shadow-lg bg-blue-400">
        <h1>Footer</h1>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia laborum aut repellendus veniam fugiat, placeat tempore voluptates recusandae. Necessitatibus quasi ut unde magni labore excepturi hic illum vel deserunt distinctio, eligendi, suscipit magnam minima maxime, doloribus animi dolorem perspiciatis ex.
      </div>
      <UseMemo/>
      <UseCallBack/>
    </div>
  );
};

export default App;