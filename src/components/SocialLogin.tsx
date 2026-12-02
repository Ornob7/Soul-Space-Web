"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "./ui/button";
import { FaApple, FaGoogle } from "react-icons/fa6";

const SocialLogin = () => {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  
  return (
    <div className="flex flex-col gap-3.5 justify-center items-center">
      <Button className="py-4 text-[#1F2937] dark:text-[#1F2937] hover:text-white w-full bg-white border border-gray-700/10">
        <FaApple className="text-white  text-4xl bg-gray-800 " />
        Continue with Apple
      </Button>
      <Button
        className="py-4 text-[#1F2937] dark:text-[#1F2937] hover:text-white w-full bg-white border border-gray-700/10"
      >
        <FaGoogle />
        Continue with Google
      </Button>
    </div>
  );
};

export default SocialLogin;
