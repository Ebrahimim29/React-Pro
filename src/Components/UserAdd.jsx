const UserAdd = ({setShowModal}) => {
    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
            <div className="bg-white p-4 rounded min-w-[500px]">
                <div className="modal-content">
                    <div className="flex justify-between items-center">
                        <h5 className="modal-title">ایجاد کاربر جدید</h5>
                        <button type="button" className="btn-close" onClick={()=>setShowModal(false)}>Close</button>
                    </div>
                    <div className="modal-body">
                        <form>
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">نام</label>
                                <input type="text" className="form-control" id="name" placeholder="EnterName" />
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserAdd;