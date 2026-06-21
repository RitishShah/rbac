import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"

const Sidebar = () => {
    const navigate = useNavigate();
    const { isLoggedIn, userData, logout } = useAuth();

    if(!isLoggedIn) {
        return null;
    }

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    // const menuItems = [
    //     { id: 1, name: 'Dashboard', icon: '', link: "/dashboard" },
    //     { id: 2, name: 'Roles', icon: '', link: "/roles" },
    //     { id: 3, name: 'Permissions', icon: '', link: "/permissions" },
    //     { id: 4, name: 'Users', icon: '', link: "/users" },
    //     { id: 5, name: 'Settings', icon: '', link: "/settings" },
    // ];

    const menuItems = userData?.paths.map((pathItr: string, itr: number) => ({
        id: itr+1,
        name: pathItr.charAt(1).toUpperCase() + pathItr.slice(2),
        icon: "📁",
        link: pathItr
    }))
  return (
    <div className="bg-indigo-900 text-white p-4 w-64 shadow-lg">
        <div className="mb-8 border-b border-indigo-700 pb-4">
            <h2 className="text-xl font-bold mb-1">{userData?.name}</h2>
            <p className="text-indigo-300 text-sm mb-2">{userData?.email}</p>
            <p className="text-xs text-indigo-200">{userData?.userrole && userData?.userrole?.length > 0 ? userData.userrole.map((roleItr) => roleItr.role.name).join(" * ") : "User"}</p>
        </div>

        <nav className="pb-70 mb-8 border-b border-indigo-700">
            <ul className="space-y-1">
                {menuItems?.map((item) => (
                    <li key={item.id}>
                        <NavLink to={item.link} className="w-full p-2 hover:bg-indigo-800 rounded flex items-center gap-2">
                            <span>{item.icon}</span>
                            {item.name}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>

        <button className="w-full hover:bg-indigo-800 px-4 py-2 rounded flex items-center" onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Sidebar