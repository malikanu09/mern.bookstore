import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    alert("Message sent successfully!");
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="p-6 border rounded-lg w-96 shadow-md relative">
        {/* Home wapas jane ke liye cross button */}
        <Link
          to="/"
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
        >
          ✕
        </Link>

        <h3 className="font-bold text-2xl text-pink-500 mb-6">Contact Us</h3>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Name */}
          <div className="mt-4 space-y-2">
            <span className="text-gray-700 dark:text-white">Name</span>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-2 border rounded-md outline-none focus:ring-1 focus:ring-pink-500"
              {...register("name", { required: true })}
            />
            {errors.name && (
              <span className="text-red-500 text-sm block">Name is required</span>
            )}
          </div>

          {/* Email */}
          <div className="mt-4 space-y-2">
            <span className="text-gray-700 dark:text-white">Email</span>
            <input
              type="email"
              placeholder="Email address"
              className="w-full px-4 py-2 border rounded-md outline-none focus:ring-1 focus:ring-pink-500"
              {...register("email", { required: true })}
            />
            {errors.email && (
              <span className="text-red-500 text-sm block">Email is required</span>
            )}
          </div>

          {/* Message */}
          <div className="mt-4 space-y-2">
            <span className="text-gray-700 dark:text-white">Message</span>
            <textarea
              placeholder="Type your message"
              rows="4"
              className="w-full px-4 py-2 border rounded-md outline-none focus:ring-1 focus:ring-pink-500"
              {...register("message", { required: true })}
            ></textarea>
            {errors.message && (
              <span className="text-red-500 text-sm block">Message cannot be empty</span>
            )}
          </div>

          {/* Submit Button */}
          <div className="mt-6">
            <button
              type="submit"
              className="w-full bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300 font-semibold"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Contact;