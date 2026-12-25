import { useContext, useState } from "react";
import UserItem from "./UserItem";
import { UserContext } from "../UserContext";
import UserAdd from "./UserAdd";
import PermissionsRP from "./PermissionsRP";

const UsersList = () => {

    const { users } = useContext(UserContext);

    const [showModal, setShowModal] = useState(false)

    return (
        <div className="bg-sky-400 shadow overflow-hidden sm:rounded-md">
            <h1 className="px-4 py-5 sm:px-6 text-lg leading-6 font-medium text-gray-700">لیست کاربران</h1>
            <div className="flex justify-end p-5">
                <PermissionsRP render={() => (
                    <button className="bg-amber-700 text-white px-4 py-4 rounded" onClick={() => setShowModal(true)}>
                        ایجاد کاربر
                    </button>
                )} />
                {showModal && <UserAdd setShowModal={setShowModal} />}
            </div>
            <ul className="border border-gray-300 divide-y divide-yellow-600 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {users.map((user) => (
                    <li key={user.id} className="px-4 py-4 sm:px-6">
                        <UserItem user={user} />
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UsersList;