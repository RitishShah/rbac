import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import axios from "axios";
import AssignRoleToUser from "../components/AssignRoleToUser";
import { X } from "lucide-react";

interface Permission { id: number, resource: string, action: string };

interface PermissionArr { permission: Permission };

interface Role { id: number, name: string, rolepermission: PermissionArr[] };

interface RoleArr { role: Role };

interface Users { id: number, name: string, email: string, createdAt: string, updatedAt: string, userrole: RoleArr[] };

const Users = () => {
    const navigate = useNavigate();

    const { token, isLoggedIn } = useAuth();
    const [users, setUsers] = useState<Users[] | []>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const closeModal = () => {
        setIsModalOpen(false);
    }

    const fetchUsersData = async () => {
        try {
            const res = await axios.get("http://localhost:7000/api/v2/user-list", { headers: { Authorization: `Bearer ${token}` } });
            const data = res.data.data;
            console.log(data);
            setUsers(data);
            console.log(users);
        } catch (error) {
            if (axios.isAxiosError(error)) {
                alert(error.response?.data?.message || "Request failed");
            } else {
                alert("Server not reachable.");
            }
            navigate("/");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if(!isLoggedIn) {
            navigate("/");
            return;
        }
        fetchUsersData();
    }, []);

        if(!isLoggedIn) {
        return (
            <div className="flex justify-center items-center min-h-screen">Redirecting...</div>
        );
    }

    if(loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">Loading Users...</div>
        );
    }

    if(!users) {
        return (
            <div className="flex justify-center items-center min-h-screen text-red-500">Failed to load Users.</div>
        );
    }
  return (
    <div className="max-w-7xl mx-auto p-4">
        <div className="flex justify-between">
            <h1 className="text-2xl font-bold mb-6">User Management</h1>
            <button onClick={() => setIsModalOpen(true)} className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors">Assign Role to User</button>
        </div>

        {isModalOpen && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-6 w-full max-w-md">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold">Assign Role to User</h2>
                        <button onClick={closeModal} className="text-gray-500 hover:text-gray-700"><X/></button>
                    </div>
                    <AssignRoleToUser onClose={closeModal}/>
                </div>
            </div>
        )}

        <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Roles</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Permissions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {users.map((user) => (
                            <tr key={user.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="font-medium text-gray-900">{user.name}</div>
                                </td>

                                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{user.email}</td>

                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex flex-wrap gap-1">
                                        {user.userrole?.map((roleItr) => (
                                            <span key={roleItr.role.id} className="px-2 py-1 text-sm rounded-full bg-blue-100 text-blue-500">{roleItr.role.name}</span>
                                        ))}
                                    </div>
                                </td>

                                <td className="px-6 py-4">
                                    {user.userrole?.length > 0 ? (
                                        <div className="flex flex-wrap gap-1">
                                            {user.userrole.map((roleItr) => (
                                                roleItr.role.rolepermission?.map((perm) => (
                                                    <span key={perm.permission.id} className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-500">{perm.permission.resource}:{perm.permission.action}</span>
                                                ))
                                            ))}
                                        </div>
                                    ) : (
                                        <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-500">No Permission</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  )
}

export default Users