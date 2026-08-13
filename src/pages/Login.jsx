import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../components/context/AuthContext.jsx"

export default function Login() {
    const [formData, setFormData] = useState({email: "", password: ""});
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();
    
    const validateForm = () => {
        const validationErrors = {};
        const emailRegex = /^[a-zA-Z0-9._%+-]+@mmu\.ac\.ke$/;

        // Email validation
        if (!formData.email) {
            validationErrors.email = "Email is required.";
        } else if (!emailRegex.test(formData.email)) {
            validationErrors.email = "Email has invalid format.";
        }

        // Password validation
        if (!formData.password) {
            validationErrors.password = "Password is required.";
        } else if (formData.password.length < 8 || formData.password.length > 16) {
            validationErrors.password = "Password has invalid length. (8-16 characters) are required.";
        }

        setErrors(validationErrors);

        return Object.keys(validationErrors).length === 0;
    };

    const handleSubmit = async(e) => {
        e.preventDefault();

        // Stop execution if form validation fails
        if (!validateForm()) return;

        // Login logic
        try{
            setIsLoading((prev) => !prev);
            setErrors({});

            const response = await fetch("http://localhost:5001/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password,
                }),
            });

            const data = await response.json();

            if(!response.ok) {
                setErrors({
                    form: data.message || "Invalid admission number or password."
                });

                return;
            }

            login(data.user, data.accessToken);

            // Successful authentication TODO: remove these
            // console.log("Logged in user:", data);

            // localStorage.setItem("accessToken", data.accessToken);

            navigate("/dashboard");
        } catch(error) {
            console.error("Login error", error);

            setErrors({
                form: "Unable to connect to the server. Please try again."
            })
        } finally{
            setIsLoading(false);
        }

    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        // Clear the error for the field as the user edits it
        if(errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: ""
            }));
        }
    }


    return (
        <div className="min-h-screen bg-surface flex flex-col items-center justify-center">
            <div className="w-full max-w-md bg-surface-2 rounded-xl shadow-xl p-8">
                <h1 className="text-3xl font-bold text-center text-primary-fg mb-8">
                    School Portal   
                </h1>

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <label className="block">
                    <span className="block mb-2 text-base font-medium text-muted">
                        Email
                    </span>
                    <input
                        type="email"
                        name="email"
                        placeholder="johndoe@example.com"
                        required
                        value={formData.email || ""}
                        onChange={handleChange}
                        className={`w-full rounded-lg border border-gray-500 text-gray-500 px-4 py-3 outline-none transition ${
                            errors.email
                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                            : "border-gray-500 focus:ring-1 focus:ring-orange-500"
                        }`}
                    />

                    {errors.email && (
                        <span className="mt-1 text-sm text-red-500 block">
                        {errors.email}
                        </span>
                    )}
                    </label>

                    <label className="block ">
                    <span className="block mb-2 text-base font-medium text-muted">
                        Password
                    </span>
                    <input
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        required
                        min-length={8}
                        max-length={16}
                        value={formData.password}
                        onChange={handleChange}
                        className={`w-full rounded-lg border border-gray-500 text-gray-500 px-4 py-3 outline-none transition ${
                            errors.password
                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                            : "border-gray-500 focus:ring-1 focus:ring-orange-500"
                        }`}
                    />

                    {errors.password && (
                        <span className="mt-1 text-sm text-red-500 block">
                        {errors.password}
                        </span>
                    )}
                    </label>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full rounded-lg bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600"
                    >
                        {isLoading ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                                    {/* Spinner SVG */}
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                </svg>
                                Logging in...
                            </span>
                        ) : (
                            "Login"
                        )}
                    </button>
                        
                    {errors.form && (
                        <span className="mt-1 text-sm text-red-500 block">
                        {errors.form}
                        </span>
                    )}
                </form>
            </div>
        </div>
    );
};