import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import CreatePermission from "../components/CreatePermission";

interface Permission { id: number, resource: string, action: string };

interface UpdatedPermissions { resource: string, actions: string[] }

const ViewPermissions = () => {
    const navigate = useNavigate();

    const { token, isLoggedIn } = useAuth();
    const [permissions, setPermissions] = useState<Permission[] | []>([]);
    const [groupedPermissions, setGroupedPermissions] = useState<UpdatedPermissions[] | []>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const fetchPermissionsDataAgain = () => {
        fetchPermissionsData();
    }

    const closeCreatePermissionModal = () => {
        setIsModalOpen(false);
    }

    const updatePermissions = (data: Permission[]) => {
        const newPermissions = Object.values(data.reduce<Record<string, UpdatedPermissions>>((acc, perm) => {
            if(!acc[perm.resource]) {
                acc[perm.resource] = {
                    resource: perm.resource,
                    actions: []
                }
            }

            acc[perm.resource].actions.push(perm.action);
            return acc;
        }, {}));

        console.log(newPermissions);

        setGroupedPermissions(newPermissions);
    }

    const fetchPermissionsData = async () => {
        try {
            const res = await axios.get("http://localhost:7000/api/v2/permissions", { headers: { Authorization: `Bearer ${token}` } });
            const data = res.data.data;
            console.log(data);
            setPermissions(data);
            updatePermissions(data);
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
        fetchPermissionsData();
    }, []);

    if(!isLoggedIn) {
        return (
            <div className="flex justify-center items-center min-h-screen">Redirecting...</div>
        );
    }

    if(loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">Loading Permissions...</div>
        );
    }

    if(!permissions) {
        return (
            <div className="flex justify-center items-center min-h-screen text-red-500">Failed to load Permissions.</div>
        );
    }
    return (
        <div className="max-w-6xl mx-auto p-4">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold mb-6">System Permissions</h1>
                <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transisition-colors" onClick={() => setIsModalOpen(true)}>
                    Create New Permission
                </button>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold">Create New Permission</h2>
                            <button className="text-gray-500 hover:text-gray-700" onClick={() => setIsModalOpen(false)}>X</button>
                        </div>
                        <CreatePermission onClose={closeCreatePermissionModal} fetchAgain={fetchPermissionsDataAgain} />
                    </div>
                </div>
            )}

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {groupedPermissions.map(({ resource, actions }) => (
                    <div key={resource} className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">
                        <div className="p-4 bg-gray-50 border-b"><h2 className="font-semibold text-lg capitalize">Resource: {resource}</h2></div>

                        <div className="p-4">
                            <h3 className="font-medium text-gray-700 mb-3">Actions:</h3>

                            <div className="flex flex-wrap gap-2">
                                {actions.map((action) => (
                                    <span className="inline-flex items-center px-3 py-1 rounded-2xl bg-blue-200 text-blue-700 text-sm">{action}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ViewPermissions