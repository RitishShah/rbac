import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
    const navigate = useNavigate();
    const { userData, logout, isLoggedIn } = useAuth();
    // console.log("UserData", userData);

    const handleLogout = () => {
        logout();
        navigate("/");
    };
    return (
        <header className="bg-indigo-900 text-white p-4 flex justify-between space-x-6">
            <div className="flex justify-center items-center pl-4">
                <NavLink to="/" end className={({ isActive }) => isActive ? "text-indigo-200 font-semibold" : "hover:text-white transition-colors"}>Home</NavLink>
            </div>
            {!isLoggedIn && (
                <div className="flex justify-center items-center">
                    <div className="flex justify-center items-center pl-4">
                        <NavLink to="/login" end className={({ isActive }) => isActive ? "text-indigo-200 font-semibold" : "hover:text-white transition-colors"}>Login</NavLink>
                    </div>
                    <div className="flex justify-center items-center pl-4">
                        <NavLink to="/register" end className={({ isActive }) => isActive ? "text-indigo-200 font-semibold" : "hover:text-white transition-colors"}>Register</NavLink>
                    </div>
                </div>
            )}

            {isLoggedIn && (
                <div className="flex items-center space-x-6">
                    <div>
                        <p className="font-semibold">Welcome, {userData?.name}</p>
                        <p className="text-sm text-gray-300">{userData?.email}</p>
                        <p className="text-sm text-gray-400">Roles: {userData?.userrole && userData.userrole?.length > 0 ? userData?.userrole.map((r) => r.role.name).join(',') : "No roles assigned"}</p>
                    </div>

                    <button className="bg-sky-600 hover:bg-sky-700 px-4 py-2 rounded-md font-medium transition-colors" aria-label="Logout" onClick={() => navigate("/profile")}>Profile</button>

                    <button className="bg-red-600 px-4 py-2 rounded-md hover:bg-red-700 transition" onClick={handleLogout}>Logout</button>
                </div>
            )}
        </header>
    )
}

export default Header;