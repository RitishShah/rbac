import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

type ModalProp = { onClose: () => void; fetchAgain: () => void }

interface Permission { id: number, resource: string, action: string };

interface PermissionArr { permission: Permission };

interface Role { id: number, name: string, rolepermission: PermissionArr[], createdAt: string, updatedAt: string };

const AssignPermissionToRole = ({ onClose, fetchAgain }: ModalProp) => {
    const { token } = useAuth();
    
    const [selectedRole, setSelectedRole] = useState("");
    const [selectedPermission, setSelectedPermission] = useState("");
    const [roles, setRoles] = useState<Role[] | []>([]);
    const [permissions, setPermissions] = useState<Permission[] | []>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchData = async () => {
        try {
            setLoading(true);

            const roleRes = await axios.get("http://localhost:7000/api/v2/roles", { headers: { Authorization: `Bearer ${token}` } });
            const roleData = roleRes.data.data;
            setRoles(roleData);
            
            const permissionRes = await axios.get("http://localhost:7000/api/v2/permissions", { headers: { Authorization: `Bearer ${token}` } });
            const permissionData = permissionRes.data.data;
            setPermissions(permissionData);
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

    useEffect(() => {
        fetchData();
    }, [token]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if(!selectedPermission || !selectedRole) {
            setError("Please select both user and role");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setSuccess("");

            const res = await axios.post("http://localhost:7000/api/v2/permission-to-role", { roleId: selectedRole, permissionId: selectedPermission }, { headers: { Authorization: `Bearer ${token}` } });
            setSuccess(res.data.message);
            setTimeout(() => {
                onClose();
                fetchAgain();
            }, 1500);
        } catch (error) {
            if (axios.isAxiosError(error)) {
                setError("Failed to assign role: " + error.response?.data?.message || "Request failed");
            } else {
                setError("Failed to assign role: Server not reachable." );
            }
        } finally {
            setLoading(false);
        }
    }

  return (
    <div>
        {error && <div className="p-3 m-2 flex items-center bg-red-100 text-red-700 rounded-md">{error}</div>}
        {success && <div className="p-3 m-2 flex items-center bg-green-100 text-green-500 rounded-md">{success}</div>}
        <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Role</label>
                <select className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500" value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)} disabled={loading}>
                    <option value="">Select a role</option>    
                    {roles.map((role) => (
                        <option key={role.id} value={role.id}> {role.name}</option>
                    ))}
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Permission</label>
                <select className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500" value={selectedPermission} onChange={(e) => setSelectedPermission(e.target.value)} disabled={loading}>
                    <option value="">Select a permission</option>
                    {permissions.map((permission) => (
                        <option key={permission.id} value={permission.id}>{permission.resource}:{permission.action}</option>
                    ))}
                </select>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
                <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100" type="button" onClick={onClose} disabled={loading}>Cancel</button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" type="submit" disabled={loading || !selectedPermission || !selectedRole}>
                    {loading ? 'Assigning...' : 'Assign Role'}
                </button>
            </div>
        </form>
    </div>
  )
}

export default AssignPermissionToRole