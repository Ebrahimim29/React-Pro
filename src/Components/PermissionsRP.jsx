import { useContext } from "react";
import { UserContext } from "../UserContext";

const PermissionsRP = ({render}) => {
    const {hasPermission} = useContext(UserContext);
    return (
        <div>
            {hasPermission && render()}
        </div>
    );
};

export default PermissionsRP;