"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { inter } from "@/components/fonts/fonts";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import NavbarGeneral from "@/components/NavbarGeneral";
import Footergeneral from "@/components/FooterGeneral";
import { useAuth } from "@/components/providers/authContext";
import { apiRoutes } from "@/lib/route";
import { api } from "@/lib/api";
import {
  IAPIResponse,
  ILogin,
  IUser,
  UserType,
  type FooterContactInfo,
} from "@/types";
import toast from "react-hot-toast";

const FOOTER_FALLBACK: FooterContactInfo = {
  email: "support@soulspace.com",
  address: "Dhaka, Bangladesh",
  contactNumber: "+880 1000000000",
  facebookLink: "https://facebook.com",
  instagramLink: "https://instagram.com",
  linkedinLink: "https://linkedin.com",
  youtubeLink: "https://youtube.com",
};

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const searchParams = useSearchParams();
  const callbackUrl = decodeURIComponent(
    searchParams.get("callbackUrl") || "/",
  );

  const router = useRouter();
  const { auth, setAuth } = useAuth();

  useEffect(() => {
    if (auth.isAuthenticated) {
      router.push(callbackUrl || "/");
    }
  }, [auth.isAuthenticated, callbackUrl, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await api.post(apiRoutes.auth.login, {
        email,
        password,
        user_type: UserType.CLIENT,
        remember_me: rememberMe,
      });
      const data = response.data as IAPIResponse<ILogin>;

      if (data.success) {
        setAuth(data?.data?.user as IUser);
        router.push(callbackUrl || "/dashboard");
      } else {
        toast.error(data.message);
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !loading) {
      handleLogin(e as any);
    }
  };

  const handleGoogleLogin = async () => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_BASE_URL}${apiRoutes.auth.googleLogin}?user_type=client`;
  };

  return (
    <section>
      <NavbarGeneral />
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 py-8">
        <div className="w-full max-w-6xl flex items-center justify-center px-4">
          <div className="bg-[url('/banner.png')] bg-cover bg-center shadow-2xl p-6 md:p-8 rounded-2xl overflow-hidden w-full flex flex-col md:flex-row">
            {/* Login Form */}
            <div className="md:w-1/2 lg:w-6/12 flex flex-col justify-center items-center bg-white text-[#1F2937] rounded-2xl p-6 md:p-10">
              <div className="w-full max-w-md">
                <div className="mb-8 text-center">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                    Welcome Back
                  </h2>
                  <p className="text-gray-600">
                    Sign in to your account to continue
                  </p>
                </div>

                {error && (
                  <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md text-sm">
                    {error}
                  </div>
                )}

                {message && (
                  <div className="mb-4 p-3 bg-green-50 text-green-700 rounded-md text-sm">
                    {message}
                  </div>
                )}

                <form
                  onSubmit={handleLogin}
                  className={`${inter.className} w-full`}
                  onKeyPress={handleKeyPress}
                >
                  <div className="mb-4">
                    <label
                      className="text-sm font-semibold text-gray-700 mb-1 block"
                      htmlFor="email"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="w-full bg-[#EFF3F6] rounded-lg text-sm font-light text-gray-700 px-4 py-3.5 border border-gray-300 outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition-all"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError("");
                      }}
                      required
                      disabled={loading}
                    />
                  </div>

                  <div className="mb-4">
                    <label
                      className="text-sm font-semibold text-gray-700 mb-1 block"
                      htmlFor="password"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        className="w-full bg-[#EFF3F6] rounded-lg text-sm font-light text-gray-700 px-4 py-3.5 border border-gray-300 outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition-all pr-12"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setError("");
                        }}
                        required
                        disabled={loading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        disabled={loading}
                      >
                        {showPassword ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="remember"
                        className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500 border-gray-300"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        disabled={loading}
                      />
                      <label
                        htmlFor="remember"
                        className="ml-2 text-sm text-gray-600"
                      >
                        Remember me
                      </label>
                    </div>
                    <a
                      href="/forgot-password"
                      className="text-[#2BB673] text-sm font-medium hover:text-green-700 transition-colors"
                    >
                      Forgot Password?
                    </a>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full text-base font-semibold bg-[#2BB673] text-white py-3.5 rounded-lg hover:bg-green-600 active:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Signing in...
                      </>
                    ) : (
                      "Sign In"
                    )}
                  </button>

                  <div className="flex justify-center items-center my-6">
                    <Separator className="flex-1 bg-gray-300" />
                    <p className="text-sm font-medium text-gray-500 mx-4">
                      Or continue with
                    </p>
                    <Separator className="flex-1 bg-gray-300" />
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <button
                      type="button"
                      onClick={handleGoogleLogin}
                      disabled={loading}
                      className="flex items-center justify-center gap-2 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-all"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="currentColor"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                      </svg>
                      <span className="text-sm font-medium">Google</span>
                    </button>
                    <button
                      type="button"
                      disabled={loading}
                      className="flex items-center justify-center gap-2 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-all"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-2-2 2-2-2-2 2-2 2 2 2-2 2 2-2 2 2 2-2 2-2-2-2 2z" />
                      </svg>
                      <span className="text-sm font-medium">Apple</span>
                    </button>
                  </div>
                </form>

                <p className="text-center text-sm font-medium text-gray-500 mt-6">
                  Don&apos;t have an account?{" "}
                  <Link
                    className="text-[#2BB673] font-semibold hover:text-green-700 transition-colors"
                    href="/register"
                  >
                    Create account
                  </Link>
                </p>
              </div>
            </div>

            {/* Image Section */}
            <div className="md:w-1/2 lg:w-6/12 relative hidden md:flex items-center justify-center p-8">
              <div className="relative w-full h-full min-h-[500px]">
                <Image
                  src="/loginleaf.png"
                  alt="Decorative leaves"
                  fill
                  className="object-contain object-right-bottom"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div className="text-center text-white bg-black/20 backdrop-blur-sm p-6 rounded-2xl max-w-md">
                  <h3 className="text-2xl font-bold mb-3">
                    Your Journey to Wellness
                  </h3>
                  <p className="text-sm opacity-90">
                    Join thousands who have found peace and balance through our
                    platform.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Loader Overlay */}
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2BB673] mx-auto"></div>
            <p className="mt-4 text-gray-700">Signing you in...</p>
          </div>
        </div>
      )}
      <Footergeneral data={FOOTER_FALLBACK} />
    </section>
  );
}
