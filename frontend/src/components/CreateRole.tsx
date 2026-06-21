import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

interface Permission { id: number, resource: string, action: string };

type ModalProp = { onClose: () => void; fetchAgain: () => void }

const CreateRole = ({ onClose, fetchAgain }: ModalProp) => {
    const { token } = useAuth();
    const [name, setName] = useState("");
    const [permissions, setPermissions] = useState<Permission[]>([]);
    const [availablePermissions, setAvailablePermissions] = useState<Permission[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchPermissions = async () => {
        try {
            const permissionRes = await axios.get("http://localhost:7000/api/v2/permissions", { headers: { Authorization: `Bearer ${token}` } });
            const permissionData = permissionRes.data.data;
            setAvailablePermissions(permissionData);
            console.log("Permission Data1", permissionData)
        } catch (error) {
            if (axios.isAxiosError(error)) {
                setError("Failed to fetch data: " + error.response?.data?.message || "Request failed");
            } else {
                setError("Failed to fetch data: Server not reachable." );
            }
        }
    }
    
    useEffect(() => {
        fetchPermissions();
        console.log("CreateRole Mounted");
    }, [token]);

    const handlePermissionToggle = (perm: Permission) => {
        setPermissions((prev) => {
            return prev.some(p => p.id === perm.id) ? prev.filter(p => p.id !== perm.id) : [...prev, perm];
        });
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if(!name) {
            setError("Role name is required.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            console.log("Pp", permissions);

            const response = await axios.post("http://localhost:7000/api/v2/create-role", 
                { name: name, permissions: permissions },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            console.log("ReS", response);

            setSuccess("Role created successfully");
            setTimeout(() => {
                fetchAgain(); //Refresh Roles List
                onClose(); //Close Modal
            }, 1500);
        } catch (error) {
            if (axios.isAxiosError(error)) {
                setError("Failed to fetch data: " + error.response?.data?.message || "Request failed");
            } else {
                setError("Failed to fetch data: Server not reachable." );
            }
        } finally {
            setLoading(false);
        }
    }
  return (
    <div className="space-y-4">
        {loading && (
            <div className="flex items-center justify-center py-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            </div>
        )}

        {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">{error}</div>
        )}

        {success && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">{success}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Role Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter Role Name" disabled={loading} className="w-full p-2 border border-gray-300 rounded-md focus:rung-blue-500" />
            </div>

            <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Select Permissions</label>
                <div className="h-50 overflow-x-auto">
                    {availablePermissions.map(p => (
                        <label key={p.id} className="flex items-center space-x-2">
                            <input id={`${p.id}`} type="checkbox" value={`${p.action}:${p.resource}`} onChange={() => handlePermissionToggle(p)}/>
                            <span className="text-sm">{p.resource}:{p.action}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
                <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100" type="button" onClick={onClose} disabled={loading}>Cancel</button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" type="submit" disabled={loading}>
                    {loading ? 'Creating...' : 'Create Role'}
                </button>
            </div>
        </form>
    </div>
  )
}

export default CreateRole