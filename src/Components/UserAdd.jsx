// import { useContext } from "react";
// import { UserContext } from "../UserContext";
import { createPortal } from "react-dom";
import { permissionHOC } from "../permissionHOC";

const UserAdd = ({ setShowModal }) => {

    // const {hasPermission} = useContext(UserContext)    
    // return hasPermission ? createPortal(

    return createPortal(
        (
            <div className="fixed inset-0 bg-black/70 flex justify-center items-center">
                <div className="bg-white p-4 rounded min-w-[500]">
                    <div className="modal-content">
                        <div className="flex justify-between items-center">
                            <h5 className="text-2xl text-sky-600">ایجاد کاربر جدید</h5>
                            <button type="button" className="btn-close" onClick={() => setShowModal(false)}>❌</button>
                        </div>
                        <div className="modal-body">
                            <form>
                                <div className="my-3">
                                    <label htmlFor="name" className="text-bold text-xl px-4">نام:</label>
                                    <input type="text" className="bg-green-300" id="name" placeholder="Enter Name" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="email" className="text-bold text-xl px-4">ایمیل:</label>
                                    <input type="email" className="bg-green-300" id="email" placeholder="Enter Email" />
                                </div>
                                <button type="submit" className="bg-amber-700 text-white px-2 py-2 rounded-2xl hover:bg-blue-500">ذخیره</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        )
        //  , document.getElementById("modal-root")) : null
        , document.getElementById("modal-root"))
};

export default permissionHOC(UserAdd);