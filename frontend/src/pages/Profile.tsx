import { useEffect, useState } from "react";
import Header from "../components/Header";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

interface Permission { id: number, resource: string, action: string };

interface PermissionArr { permission: Permission };

interface Role { id: number, name: string, rolepermission: PermissionArr[] };

interface RoleArr { role: Role };

interface Profile { name: string, email: string, userrole: RoleArr[] };

const Profile = () => {
    const navigate = useNavigate();

    const { token, isLoggedIn } = useAuth();
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchProfileData = async () => {
        try {
            const res = await axios.get("http://localhost:7000/api/v2/me", { headers: { Authorization: `Bearer ${token}` } });
            const data = res.data.data.user;
            console.log(data);
            setProfile(data);
        } catch (error) {
            if (axios.isAxiosError(error)) {
                alert(error.response?.data?.message || "Request failed");
            } else {
                alert("Server not reachable.");
            }
            navigate("/")
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if(!isLoggedIn) {
            navigate("/");
            return;
        }
        fetchProfileData();
    }, []);

    if(!isLoggedIn) {
        return (
            <div className="flex justify-center items-center min-h-screen">Redirecting...</div>
        );
    }

    if(loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">Loading Profile...</div>
        );
    }

    if(!profile) {
        return (
            <div className="flex justify-center items-center min-h-screen text-red-500">Failed to load profile.</div>
        );
    }
    return (
        <>
            <Header/>
            <div className="max-w-4xl mx-auto p-4 space-y-6">
                <div>
                    <div className="p-6">
                        <h2 className="text-2xl font-bold mb-2">{profile.name}</h2>
                        <p className="text-gray-600 mb-4">{profile.email}</p>

                        <div className="mb-4">
                            <h3 className="text-lg font-semibold mb-1">Roles:</h3>
                            <div className="flex flex-wrap gap-2">
                                {profile.userrole?.map((roleItr) => (
                                    <div key={roleItr.role.id}>{roleItr.role.name}</div>
                                ))}
                            </div>
                        </div>

                        <h3 className="text-lg font-semibold mb-4">Permissions</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full border border-gray-200 text-sm">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="border px-3 py-2 text-left">Role</th>
                                        <th className="border px-3 py-2 text-left">Resource</th>
                                        <th className="border px-3 py-2 text-left">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {profile.userrole?.flatMap((roleItr) => (
                                        roleItr.role?.rolepermission?.map((permissionItr) => (
                                            <tr key={`${roleItr.role.id}-${permissionItr.permission.id}`}>
                                                <td className="border px-3 py-2">{roleItr.role.name}</td>
                                                <td className="border px-3 py-2">{permissionItr.permission.resource}</td>
                                                <td className="border px-3 py-2">{permissionItr.permission.action}</td>
                                            </tr>
                                        ))
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Profile;