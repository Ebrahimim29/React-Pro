import UsersList from "./Components/UsersList";


const App = () => {

  return (
    <div className="bg-amber-600 p-4 rounded-lg shadow pb-20">
      <h1 className="text-2xl font-bold text-green-700">سامانه مدیریت کاربران</h1>    
      <UsersList/>
      <div className="fixed bottom-0 left-0 right-0 p-4 shadow-lg bg-blue-400">
        <h1>Footer</h1>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia laborum aut repellendus veniam fugiat, placeat tempore voluptates recusandae. Necessitatibus quasi ut unde magni labore excepturi hic illum vel deserunt distinctio, eligendi, suscipit magnam minima maxime, doloribus animi dolorem perspiciatis ex.
      </div>
    </div>
  );
};

export default App;