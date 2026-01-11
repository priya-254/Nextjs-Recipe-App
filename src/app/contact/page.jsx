"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">

      {/* 1. Heading */}
      <section className="text-center">
        <h1 className="text-4xl font-bold text-gray-800">
          Contact <span className="text-green-600">Us</span>
        </h1>
        <p className="mt-4 text-gray-600">
          We'd love to hear from you. Get in touch!
        </p>
      </section>

      {/* 2. Content */}
      <section className="grid md:grid-cols-2 gap-10">

        {/* Contact Form */}
        <div className="bg-white rounded-2xl shadow p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Send a Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-600 outline-none"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-600 outline-none"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-600 outline-none"
            />

            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-3 rounded-lg shadow hover:bg-green-700"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-2xl shadow p-8 space-y-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Contact Information
          </h2>

          <div className="text-gray-600 space-y-3">
            <p><strong>Email:</strong> support@recipeworld.com</p>
            <p><strong>Phone:</strong> +91 98765 43210</p>
            <p><strong>Address:</strong> New Delhi, India</p>
            <p><strong>Working Hours:</strong> Mon – Sat (9AM – 6PM)</p>
          </div>

          <Link
            href="/"
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            Back to Home
          </Link>
        </div>

      </section>
    </main>
  );
}
