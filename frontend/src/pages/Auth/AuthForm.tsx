import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

interface AuthFormProp { mode: 'register' | 'login' };

const AuthForm = ({ mode }: AuthFormProp) => {
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const isLogin: boolean = mode === 'login';
    const { login } = useAuth();

    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const endPoint: string = isLogin ? "http://localhost:7000/api/v2/login" : "http://localhost:7000/api/v2/create-user";

        try {
            const response = await axios.post(endPoint, { name, email, password });
            const data = response.data.data;

            console.log("UserData", data);

            login(data?.token, data?.user);

            alert(`${isLogin ? "Login" : "Register"} successfully.`)
            navigate("/");
        } catch (error) {
            if (axios.isAxiosError(error)) {
                alert(error.response?.data?.message || "Request failed");
            } else {
                alert("Server not reachable.");
            }
            console.log("ERR:", error);
        } finally {
            setLoading(false);
        }

    }
    return (
        <>
            <div className="flex justify-center items-center min-h-screen bg-gray-100">
                <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
                    <h2 className="text-2xl font-semibold text-center mb-6">{isLogin ? "Login" : "Register"}</h2>
                    <form className="space-y-5" onSubmit={handleSubmit}>
                        {!isLogin && (
                            <div>
                                <label className="block textgray-700 mb-1">Username</label>
                                <input className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your username" />
                            </div>
                        )}

                        <div>
                            <label className="block text-gray-700 mb-1">Email</label>
                            <input className="w-full px-4 py-2 border rounded-md focus:outine-none focus:ring-2 focus:ring-blue-500" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />
                        </div>

                        <div>
                            <label className="block text-gray-700 mb-1">Password</label>
                            <input className="w-full px-4 py-2 border rounded-md focus:outine-none focus:ring-2 focus:ring-blue-500" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" />
                        </div>

                        <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition disabled:opacity-50" type="submit" disabled={loading}>
                            {loading ? "Please wait..." : (isLogin ? "Login" : "Register")}
                        </button>

                        <div className="flex justify-center items-center space-x-1">
                            <p className="text-sm">{isLogin ? "Don't have an account?" : "Already have an account?"}</p>
                            <button className="text-blue-600 text-sm cursor-pointer" onClick={() => navigate(isLogin ? "/register" : "/login")}>{isLogin ? "Register": "Login"}</button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default AuthForm