"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import Footergeneral from "@/components/FooterGeneral";
import NavbarGeneral from "@/components/NavbarGeneral";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { FaApple, FaGoogle } from "react-icons/fa6";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { apiRoutes } from "@/lib/route";
import { UserType, type FooterContactInfo } from "@/types";

const FOOTER_FALLBACK: FooterContactInfo = {
  email: "support@soulspace.com",
  address: "Dhaka, Bangladesh",
  contactNumber: "+880 1000000000",
  facebookLink: "https://facebook.com",
  instagramLink: "https://instagram.com",
  linkedinLink: "https://linkedin.com",
  youtubeLink: "https://youtube.com",
};

export default function RegisterPageTest() {
  const [email, setEmail] = useState("");
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const router = useRouter();

  // Validate form
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!fname.trim()) {
      newErrors.fname = "First name is required";
    }

    if (!lname.trim()) {
      newErrors.lname = "Last name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!acceptedTerms) {
      newErrors.terms = "You must accept the terms and conditions";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle register
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      setMessage("");
      setErrors({});

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}${apiRoutes.auth.register}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
            first_name: fname,
            last_name: lname,
            user_type: UserType.CLIENT,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        // Handle specific error cases
        if (
          data.message?.includes("already exists") ||
          data.message?.includes("duplicate")
        ) {
          setErrors({ email: "An account with this email already exists" });
        } else {
          setMessage(data.message || "Registration failed. Please try again.");
        }
        return;
      }

      if (data.success) {
        setMessage("Registration successful! Redirecting to login...");

        // Auto login after successful registration (optional)
        // You could automatically log the user in here if your API supports it

        // Redirect to login page after 2 seconds
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      } else {
        setMessage(data.message || "Registration failed");
      }
    } catch (error) {
      console.error("Registration error:", error);
      setMessage("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle Google login
  const handleGoogleLogin = async () => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_BASE_URL}${apiRoutes.auth.googleLogin}?user_type=client`;
  };

  // Handle Apple login
  const handleAppleLogin = () => {
    setMessage("Apple login coming soon...");
    // Implement Apple OAuth here
  };

  // Handle Enter key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !loading) {
      handleRegister(e as any);
    }
  };

  return (
    <section className="min-h-screen bg-gray-50">
      <NavbarGeneral />
      <div className="flex flex-col items-center justify-center pt-30 pb-10">
        <div className="w-full max-w-6xl flex items-center justify-center px-4">
          <div className="bg-[url('/banner.png')] bg-cover bg-center shadow-2xl p-6 md:p-8 rounded-2xl overflow-hidden w-full flex flex-col md:flex-row">
            {/* Registration Form */}
            <div className="md:w-1/2 lg:w-6/12 flex flex-col justify-center items-center bg-white text-[#1F2937] rounded-2xl p-6 md:p-8 lg:p-10">
              <div className="w-full max-w-md">
                <div className="mb-6 text-center">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                    Create Account
                  </h2>
                  <p className="text-gray-600">Join our community today</p>
                </div>

                {/* Error/Success Messages */}
                {message && (
                  <div
                    className={`mb-4 p-3 rounded-md text-sm ${
                      message.includes("successful")
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {message}
                  </div>
                )}

                <form
                  onSubmit={handleRegister}
                  onKeyPress={handleKeyPress}
                  className="space-y-4"
                >
                  {/* Name Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label htmlFor="fname" className="text-sm font-medium">
                        First name *
                      </Label>
                      <input
                        type="text"
                        id="fname"
                        placeholder="First name"
                        className={`w-full text-sm bg-[#EFF3F6] p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition-all ${
                          errors.fname ? "border-red-300" : "border-gray-300"
                        }`}
                        value={fname}
                        onChange={(e) => {
                          setFname(e.target.value);
                          if (errors.fname)
                            setErrors((prev) => ({ ...prev, fname: "" }));
                        }}
                        disabled={loading}
                      />
                      {errors.fname && (
                        <p className="text-xs text-red-600">{errors.fname}</p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="lname" className="text-sm font-medium">
                        Last name *
                      </Label>
                      <input
                        type="text"
                        id="lname"
                        placeholder="Last name"
                        className={`w-full text-sm bg-[#EFF3F6] p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition-all ${
                          errors.lname ? "border-red-300" : "border-gray-300"
                        }`}
                        value={lname}
                        onChange={(e) => {
                          setLname(e.target.value);
                          if (errors.lname)
                            setErrors((prev) => ({ ...prev, lname: "" }));
                        }}
                        disabled={loading}
                      />
                      {errors.lname && (
                        <p className="text-xs text-red-600">{errors.lname}</p>
                      )}
                    </div>
                  </div>

                  {/* Email Field */}
                  <div className="space-y-1">
                    <Label htmlFor="email" className="text-sm font-medium">
                      Email *
                    </Label>
                    <input
                      type="email"
                      id="email"
                      placeholder="you@example.com"
                      className={`w-full text-sm bg-[#EFF3F6] p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition-all ${
                        errors.email ? "border-red-300" : "border-gray-300"
                      }`}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email)
                          setErrors((prev) => ({ ...prev, email: "" }));
                      }}
                      disabled={loading}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>

                  {/* Password Field */}
                  <div className="space-y-1">
                    <Label htmlFor="password" className="text-sm font-medium">
                      Password *
                    </Label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        placeholder="At least 6 characters"
                        className={`w-full text-sm bg-[#EFF3F6] p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition-all pr-12 ${
                          errors.password ? "border-red-300" : "border-gray-300"
                        }`}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (errors.password)
                            setErrors((prev) => ({ ...prev, password: "" }));
                          if (errors.confirmPassword)
                            setErrors((prev) => ({
                              ...prev,
                              confirmPassword: "",
                            }));
                        }}
                        disabled={loading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        disabled={loading}
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="text-xs text-red-600">{errors.password}</p>
                    )}
                  </div>

                  {/* Confirm Password Field */}
                  <div className="space-y-1">
                    <Label
                      htmlFor="confirmPassword"
                      className="text-sm font-medium"
                    >
                      Confirm Password *
                    </Label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        id="confirmPassword"
                        placeholder="Confirm your password"
                        className={`w-full text-sm bg-[#EFF3F6] p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition-all pr-12 ${
                          errors.confirmPassword
                            ? "border-red-300"
                            : "border-gray-300"
                        }`}
                        value={confirmPassword}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value);
                          if (errors.confirmPassword)
                            setErrors((prev) => ({
                              ...prev,
                              confirmPassword: "",
                            }));
                        }}
                        disabled={loading}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        disabled={loading}
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <p className="text-xs text-red-600">
                        {errors.confirmPassword}
                      </p>
                    )}
                  </div>

                  {/* Terms Checkbox */}
                  <div className="space-y-2">
                    <div className="flex items-start space-x-3">
                      <Checkbox
                        id="terms"
                        checked={acceptedTerms}
                        onCheckedChange={(checked) => {
                          setAcceptedTerms(checked as boolean);
                          if (errors.terms)
                            setErrors((prev) => ({ ...prev, terms: "" }));
                        }}
                        disabled={loading}
                        className={`mt-1 ${
                          errors.terms ? "border-red-300" : ""
                        }`}
                      />
                      <div className="space-y-1">
                        <Label
                          htmlFor="terms"
                          className="text-sm font-normal cursor-pointer"
                        >
                          I agree to the{" "}
                          <Link
                            href="/terms"
                            className="text-[#2BB673] hover:underline"
                          >
                            Terms and Conditions
                          </Link>{" "}
                          and{" "}
                          <Link
                            href="/privacy"
                            className="text-[#2BB673] hover:underline"
                          >
                            Privacy Policy
                          </Link>
                        </Label>
                        {errors.terms && (
                          <p className="text-xs text-red-600">{errors.terms}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Separator */}
                  <div className="flex justify-center items-center my-6">
                    <Separator className="flex-1 bg-gray-300" />
                    <p className="text-sm font-medium text-gray-500 mx-4">
                      Or continue with
                    </p>
                    <Separator className="flex-1 bg-gray-300" />
                  </div>

                  {/* Social Login Buttons */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleAppleLogin}
                      disabled={loading}
                      className="flex items-center justify-center gap-2 py-3 border border-gray-300 hover:bg-gray-50"
                    >
                      <FaApple className="text-lg" />
                      <span>Apple</span>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleGoogleLogin}
                      disabled={loading}
                      className="flex items-center justify-center gap-2 py-3 border border-gray-300 hover:bg-gray-50"
                    >
                      <FaGoogle className="text-lg" />
                      <span>Google</span>
                    </Button>
                  </div>

                  {/* Register Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#2BB673] hover:bg-green-600 text-white font-semibold py-3.5 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        Creating Account...
                      </>
                    ) : (
                      "Create Account"
                    )}
                  </button>
                </form>

                {/* Login Link */}
                <p className="text-center text-sm font-medium text-gray-500 mt-6">
                  Already have an account?{" "}
                  <Link
                    className="text-[#2BB673] font-semibold hover:underline"
                    href="/login"
                  >
                    Login here
                  </Link>
                </p>
              </div>
            </div>

            {/* Image Section */}
            <div className="md:w-1/2 lg:w-6/12 relative hidden md:flex items-center justify-center p-8">
              <div className="relative w-full h-full min-h-[600px]">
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
                    Begin Your Journey
                  </h3>
                  <p className="text-sm opacity-90">
                    Join thousands of users who have found peace and balance
                    through our platform.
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
            <p className="mt-4 text-gray-700">Creating your account...</p>
          </div>
        </div>
      )}
      <Footergeneral data={FOOTER_FALLBACK} />
    </section>
  );
}
