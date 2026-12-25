import { useContext } from "react";
import { UserContext } from "../UserContext";
import { permissionHOC } from "../permissionHOC";

const UserItem = ({ user }) => {

    const { deleteUser, hasPermission } = useContext(UserContext);


    return hasPermission ? (

        <div className="bg-white shadow overflow-hidden sm:rounded-lg p-4">
            <h1 className="text-lg font-medium text-gray-900">{user.name}</h1>
            <p className="mt-1 text-sm text-red-500">{user.email}</p>
            <button
                onClick={() => deleteUser(user.id)}
                className="mt-3 inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 
            font-medium rounded shadow-sm text-white bg-pink-800 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-700">
                Delete
            </button>
        </div>

    ) : null;

};

export default permissionHOC(UserItem);