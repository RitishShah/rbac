import axios from "axios";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

type ModalProp = { onClose: () => void; fetchAgain: () => void }

const CreatePermission = ({ onClose, fetchAgain }: ModalProp) => {
    const { token } = useAuth();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [resource, setResource] = useState("");
    const [action, setAction] = useState("");
    const [path, setPath] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if(!resource) {
            setError("Resource required.");
            return;
        }
        if(!action) {
            setError("Action required.");
            return;
        }
        if(!action) {
            setError("Path required.");
            return;
        }
        try {
            setLoading(true);
            setError("");

            const response = await axios.post(
                "http://localhost:7000/api/v2/create-permission",
                { resource, action, path },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            console.log("Ress", response);

            setSuccess("Permission created successfully");
            setTimeout(() => {
                fetchAgain(); //Refresh Permission List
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
            <div className="bg-green-100 border border-green-400 text-green700 px-4 py-3 rounded">{success}</div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Resource</label>
                <input className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" type="text" value={resource} onChange={(e) => setResource(e.target.value)} placeholder="e.g., users, posts, comments" disabled={loading} />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Path</label>
                <input className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" type="text" value={path} onChange={(e) => setPath(e.target.value)} placeholder="e.g., /users, /posts, /comments" disabled={loading} />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Action</label>
                <select className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" value={action} onChange={(e) => setAction(e.target.value)} disabled={loading}>
                    <option value="">Select an action</option>
                    <option value="CREATE">CREATE</option>
                    <option value="READ">READ</option>
                    <option value="UPDATE">UPDATE</option>
                    <option value="DELETE">DELETE</option>
                </select>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
                <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50" type="button" onClick={onClose} disabled={loading}>Cancel</button>
                <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50" type="submit" disabled={loading || !resource || !action}>
                    {loading ? "Creating..." : "Create Permission"}
                </button>
            </div>
        </form>
    </div>
  )
}

export default CreatePermission;