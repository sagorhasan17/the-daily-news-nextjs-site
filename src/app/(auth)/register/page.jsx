"use client";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaImage,
  FaLock,
  FaUser,
} from "react-icons/fa";
import { toast } from "react-toastify";

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const handleOnSubmit = async (data) => {
    setIsLoading(true);
    const { data: userData, error } = await authClient.signUp.email({
      name: data.name, // required
      email: data.email, // required
      password: data.password, // required
      image: data.image_url,
      callbackURL: "/",
    });

    if (userData) {
      toast.success("User created successfully", {
        autoClose: 1000,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
        position: "top-center",
      });
      setIsLoading(false);
    } else {
      toast.error(error.message, {
        autoClose: 1000,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
        position: "top-center",
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-500 via-indigo-500 to-purple-600 px-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white/20">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          Create Account
        </h2>

        {/* Form */}
        <form className="space-y-4" onClick={handleSubmit(handleOnSubmit)}>
          {/* Name */}
          <div className="relative">
            <FaUser className="absolute top-3 left-3 text-gray-300" />
            <input
              type="text"
              placeholder="Full Name"
              {...register("name", { required: true })}
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>
          {/* Email */}
          <div className="relative">
            <FaEnvelope className="absolute top-3 left-3 text-gray-300" />
            <input
              type="email"
              placeholder="Email Address"
              {...register("email", { required: true })}
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>
          {/* Photo URL */}
          <div className="relative">
            <FaImage className="absolute top-3 left-3 text-gray-300" />
            <input
              type="text"
              placeholder="Photo URL"
              {...register("image_url", { required: true })}
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>
          {/* Password */}
          <div className="relative">
            {/* Lock Icon */}
            <FaLock className="absolute top-3 left-3 text-gray-300" />

            {/* Input */}
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              {...register("password", { required: true })}
              className="w-full pl-10 pr-10 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
            />

            {/* Eye Icon */}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-3 right-3 text-gray-300 cursor-pointer hover:text-white"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          {/* Button */}
          <button
            type="submit"
            className="w-full py-2 cursor-pointer rounded-lg bg-white text-indigo-600 font-semibold hover:bg-gray-100 transition duration-300"
          >
            {isLoading ? "Loading..." : "Create Account"}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-800 mt-4">
          Already have an account?{" "}
          <Link href="/login" className="text-white hover:underline">
            <span className="underline cursor-pointer hover:text-indigo-400">
              Login
            </span>
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
