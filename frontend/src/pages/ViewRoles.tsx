import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import AssignPermissionToRole from "../components/AssignPermissionToRole";
import CreateRole from "../components/CreateRole";

interface Permission { id: number, resource: string, action: string };

interface PermissionArr { permission: Permission };

interface Role { id: number, name: string, rolepermission: PermissionArr[], createdAt: string, updatedAt: string };

const ViewRoles = () => {
    const navigate = useNavigate();

    const { token, isLoggedIn } = useAuth();
    const [roles, setRoles] = useState<Role[] | []>([]);
    const [loading, setLoading] = useState(true);
    const [isCreateRoleModalOpen, setIsCreateRoleModalOpen] = useState(false);
    const [isAssignPermissionToRoleModalOpen, setIsAssignPermissionToRoleModalOpen] = useState(false);

    const closeCreateRoleModal = () => {
        setIsCreateRoleModalOpen(false);
    }

    const fetchRoleDataAgain = () => {
        fetchRolesData();
    }

    const closeAssignPermissionToRoleModal = () => {
        setIsAssignPermissionToRoleModalOpen(false);
    }

    const fetchRolesData = async () => {
        try {
            const res = await axios.get("http://localhost:7000/api/v2/roles", { headers: { Authorization: `Bearer ${token}` } });
            const data = res.data.data;
            console.log(data);
            setRoles(data);
            console.log(roles);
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
        fetchRolesData();
    }, []);

    if(!isLoggedIn) {
        return (
            <div className="flex justify-center items-center min-h-screen">Redirecting...</div>
        );
    }

    if(loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">Loading Roles...</div>
        );
    }

    if(!roles) {
        return (
            <div className="flex justify-center items-center min-h-screen text-red-500">Failed to load Roles.</div>
        );
    }
    return (
        <div className="max-w-6xl mx-auto p-4">
            <div className="flex justify-between mb-1">
                <h1 className="text-2xl font-bold mb-6">System Roles</h1>
                <div>
                    <button onClick={() => setIsCreateRoleModalOpen(true)} className="bg-green-500 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors mr-4">Create Role</button>
                    <button onClick={() => setIsAssignPermissionToRoleModalOpen(true)} className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors">Assign Permission to Role</button>
                </div>
            </div>

            {isCreateRoleModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold">Create Role</h2>
                            <button onClick={closeCreateRoleModal} className="text-gray-500 hover:text-gray-700"><X/></button>
                        </div>
                        <CreateRole onClose={closeCreateRoleModal} fetchAgain={fetchRoleDataAgain}/>
                    </div>
                </div>
            )}

            {isAssignPermissionToRoleModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold">Assign Permission to Role</h2>
                            <button onClick={closeAssignPermissionToRoleModal} className="text-gray-500 hover:text-gray-700"><X/></button>
                        </div>
                        <AssignPermissionToRole onClose={closeAssignPermissionToRoleModal} fetchAgain={fetchRoleDataAgain}/>
                    </div>
                </div>
            )}

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {roles.map((roleItr) => (
                    <div key={roleItr.id} className="bg-white rounded-lg shadow overflow-hidden border border=gray-200">
                        <div className="p-4 bg-gray-50 border-b"><h2 className="font-semibold text-lg">{roleItr.name}</h2></div>

                        <div className="p-4">
                            <div className="mb-3">
                                <div className="text-sm text-gray-500">Created: {new Date(roleItr.createdAt).toDateString()}</div>
                                <div className="text-sm text-gray-500">Updated: {new Date(roleItr.updatedAt).toDateString()}</div>
                            </div>

                            {roleItr.rolepermission.length > 0 ? (
                                <>
                                    <h3 className="font-medium mb-2">Permissions:</h3>
                                    <div className="spacey-2">
                                        {roleItr.rolepermission.map((permissionItr) => (
                                            <div key={permissionItr.permission.id} className="flex justify-between text-sm">
                                                <span className="font-medium">{permissionItr.permission.resource}</span>
                                                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-1xl">{permissionItr.permission.action}</span>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <p className="text-gray-500 text-sm">No data found</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ViewRoles