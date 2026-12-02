"use client";
import { useState } from "react";
import { grotesk, inter } from "./fonts/fonts";
import { api } from "@/lib/api";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse } from "@/types";
import toast from "react-hot-toast";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    company: "",
    employeeNumber: "",
    message: "",
    terms: false,
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.terms) {
      alert("Please accept the Terms before submitting.");
      return;
    }
    try {
      setIsSubmitting(true);
      const res = await api
        .post<IAPIResponse<null>>(apiRoutes.auth.contactUs, {
          fullName: form.fullName,
          email: form.email,
          company: form.company,
          employeeNumber: form.employeeNumber,
          message: form.message,
        })
        .then((res) => res.data);
      if (res?.success) {
        toast.success(res.message);
        setForm({
          fullName: "",
          email: "",
          company: "",
          employeeNumber: "",
          message: "",
          terms: false,
        });
      }
    } catch (e: any) {
      toast.error(e?.data?.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className=" flex items-center justify-center  text-[#01292D]">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow p-4 lg:p-8">
        <div className="text-center mb-8">
          <span className="text-sm font-medium text-[#245E94] bg-[#CCEDEE99] px-3 py-1 rounded-full">
            Connect
          </span>
          <h1
            className={`${grotesk.className} text-4xl sm:text-5xl lg:text-6xl font-semibold mt-4 `}
          >
            Lets Start the Conversation
          </h1>
          <p className=" text-lg font-normal  mt-6 ">
            We are here to support your mental health journey.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name & Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium">
                Full Name<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Abid Hassan"
                required
                className="mt-1 p-3 block w-full text-gray-500 rounded-md border-1 border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Work email<span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@email.com"
                required
                className="mt-1 p-3  block w-full rounded-md border-1 border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Company & Employee Number */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Your Company
              </label>
              <input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="XYZ Ltd."
                className="mt-1 p-3  block w-full rounded-md border-1 border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Employee Number
              </label>
              <select
                name="employeeNumber"
                value={form.employeeNumber}
                onChange={handleChange}
                className="mt-1 p-3  block w-full rounded-md border-1 border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select one...</option>
                <option value="1-10">1-10</option>
                <option value="11-50">11-50</option>
                <option value="51-200">51-200</option>
                <option value="201-500">201-500</option>
                <option value="500+">500+</option>
              </select>
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Message<span className="text-red-500">*</span>
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Type your message..."
              required
              rows={5}
              className="mt-1 block w-full p-3 rounded-md border-1 border-gray-300 shadow-sm focus:ring-2 focus:ring-gray-300"
            />
          </div>

          {/* Terms */}
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              name="terms"
              id="terms"
              checked={form.terms}
              onChange={handleChange}
              className="h-4 w-4 text-blue-600 border-1 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="terms" className="text-sm">
              I accept the Terms
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting || !form.terms}
            className={`${inter.className} w-52 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 rounded-full bg-[#2BB673] text-white font-medium py-2 px-11 shadow hover:opacity-80 transition`}
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
