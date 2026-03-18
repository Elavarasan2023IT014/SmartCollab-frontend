// src/pages/ProfilePage.jsx or src/components/ProfilePage.jsx

import React, { useState, useEffect } from "react";
import axios from "axios";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState("");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true); // Static toggle

  const token = localStorage.getItem("authToken");

  useEffect(() => {
    if (!token) {
      setLoading(false);
      setMessage("Please log in to view your profile.");
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await axios.get("https://smartcollab-backend.onrender.com/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data.user);
      } catch (err) {
        console.error(err);
        setMessage("Failed to load profile. Please log in again.");
        localStorage.removeItem("authToken");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [token]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
      setMessage("");
    }
  };

  const handleUpdateAvatar = async () => {
    if (!selectedFile || !user) return;

    setUpdating(true);
    setMessage("");

    const formData = new FormData();
    formData.append("avatarUrl", selectedFile);

    try {
      const res = await axios.put(
        `https://smartcollab-backend.onrender.com/api/auth/${user.id}/avatar`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setUser(res.data.user);
      setMessage("Profile picture updated successfully!");
      setSelectedFile(null);
      setPreview(null);
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to update avatar.");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-lg text-gray-700">Loading profile...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-800 mb-6 text-lg">{message}</p>
          <a href="/login" className="text-blue-600 hover:underline font-medium">
            Go to Login
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 flex items-center justify-center">
      <div className="max-w-lg w-full">
        {/* Main Compact Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Dark Header */}
          <div className="h-24 bg-gradient-to-r from-gray-900 to-gray-700"></div>

          <div className="relative px-6 pb-8 -mt-10">
            {/* Avatar - Centered */}
            <div className="flex justify-center">
              <div className="relative">
                <img
                  src={preview || user.avatarUrl || "/default-avatar.png"}
                  alt="Profile"
                  className="w-28 h-28 rounded-full border-6 border-white shadow-xl object-cover bg-gray-300"
                />
                {updating && (
                  <div className="absolute inset-0 rounded-full bg-black bg-opacity-50 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
                  </div>
                )}
              </div>
            </div>

            {/* User Info */}
            <div className="text-center mt-4">
              <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
              <p className="text-base text-gray-600 mt-1">{user.email}</p>
            </div>

            {/* Update Profile Picture - Compact */}
            <div className="mt-8 bg-gray-50 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center">
                Update Profile Picture
              </h2>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <div className="text-center">
                  <p className="text-xs font-medium text-gray-600 mb-2">Current</p>
                  <img
                    src={preview || user.avatarUrl || "/default-avatar.png"}
                    alt="Preview"
                    className="w-20 h-20 rounded-full object-cover border-4 border-gray-300 shadow"
                  />
                </div>

                <div className="w-full max-w-xs space-y-4">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="block w-full text-sm text-gray-600
                      file:mr-3 file:py-2 file:px-4
                      file:rounded-lg file:border-0
                      file:text-sm file:font-medium
                      file:bg-gray-800 file:text-white
                      hover:file:bg-gray-900 cursor-pointer
                      border border-gray-300 rounded-lg"
                  />

                  {selectedFile && (
                    <button
                      onClick={handleUpdateAvatar}
                      disabled={updating}
                      className="w-full py-2.5 bg-gray-800 text-white text-sm font-semibold rounded-lg shadow hover:bg-gray-900 disabled:opacity-60 transition"
                    >
                      {updating ? "Updating..." : "Upload Picture"}
                    </button>
                  )}
                </div>
              </div>

              {message && (
                <p
                  className={`mt-5 text-center text-sm font-medium ${
                    message.includes("success") ? "text-green-700" : "text-red-700"
                  }`}
                >
                  {message}
                </p>
              )}
            </div>

            {/* Notifications Toggle - Compact */}
            <div className="mt-6 bg-gray-50 rounded-xl p-5 flex items-center justify-between">
              <div>
                <p className="text-base font-medium text-gray-800">Email Notifications</p>
                <p className="text-xs text-gray-600 mt-1">Receive account updates via email</p>
              </div>

              <button
                onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
                  notificationsEnabled ? "bg-gray-800" : "bg-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                    notificationsEnabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;