import { useContext } from "react";
import UserItem from "./UserItem";
import { UserContext } from "../UserContext";

const UsersList = () => {

    const {users} = useContext(UserContext);

    return (
        <div className="bg-sky-400 shadow overflow-hidden sm:rounded-md">
            <h1 className="px-4 py-5 sm:px-6 text-lg leading-6 font-medium text-gray-700">لیست کاربران</h1>
            <ul>
                {users.map((user) => (
                    <li key={user.id} className="px-4 py-4 sm:px-6">
                        <UserItem user={user}/>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UsersList;