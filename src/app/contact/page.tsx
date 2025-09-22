"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`✅ Message Sent!\n\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="min-h-screen flex justify-center items-center bg-gradient-to-br from-gray-900 via-black to-gray-800 p-6">
      <div className="backdrop-blur-xl bg-white/10 border border-cyan-500 shadow-2xl shadow-cyan-500/30 rounded-3xl p-10 w-full max-w-2xl">
        
        {/* Title */}
        <h1 className="text-4xl font-extrabold text-center mb-6 bg-gradient-to-r from-cyan-400 to-green-400 text-transparent bg-clip-text drop-shadow-lg">
          Get in Touch
        </h1>
        <p className="text-center text-gray-400 mb-8">
          Let’s connect through Phone, WhatsApp, or Email 🚀
        </p>

        {/* Contact Info */}
        <div className="grid gap-4 md:grid-cols-3 mb-10">
          <div className="bg-black/40 p-4 rounded-xl border border-gray-700 hover:border-cyan-400 transition shadow-md text-center">
            <p className="text-xl">📞</p>
            <p className="text-gray-300">Phone</p>
            <p className="text-white font-semibold">03455150512</p>
          </div>
          <div className="bg-black/40 p-4 rounded-xl border border-gray-700 hover:border-green-400 transition shadow-md text-center">
            <p className="text-xl">💬</p>
            <p className="text-gray-300">WhatsApp</p>
            <p className="text-white font-semibold">03455150512</p>
          </div>
          <div className="bg-black/40 p-4 rounded-xl border border-gray-700 hover:border-pink-400 transition shadow-md text-center">
            <p className="text-xl">📧</p>
            <p className="text-gray-300">Email</p>
            <p className="text-white font-semibold">khurram0551512@gmail.com</p>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            name="name"
            placeholder="Your Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-4 rounded-xl bg-black/40 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-4 rounded-xl bg-black/40 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400"
          />
          <textarea
            name="message"
            placeholder="Write your message here..."
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="w-full p-4 rounded-xl bg-black/40 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-500 to-green-500 hover:from-green-500 hover:to-cyan-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-cyan-500/40 transition transform hover:scale-105"
          >
            🚀 Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
