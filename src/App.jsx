import UsersList from "./Components/UsersList";


const App = () => {

  return (
    <div className="bg-amber-600 p-4 rounded-lg shadow">
      <h1 className="text-2xl font-bold text-green-700">سامانه مدیریت کاربران</h1>    
      <UsersList/>
    </div>
  );
};

export default App;