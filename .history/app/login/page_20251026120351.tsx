"use client";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      {/* Logo + Title */}
      <div className="flex flex-col items-center mb-10">
        <div className="flex items-center space-x-2 mb-3">
          {/* شعار بسيط */}
          <div className="w-10 h-10 bg-[#6C4ED9] rounded-full flex items-center justify-center">
            <span className="text-yellow-300 font-bold text-xl">M</span>
          </div>
          <h1 className="text-3xl font-bold">
            <span className="text-black">Med</span>
            <span className="text-[#6C4ED9]">Zone</span>
          </h1>
        </div>
        <h2 className="text-4xl font-extrabold text-black">Welcome Back!</h2>
      </div>

      {/* Login Form */}
      <div className="bg-[#6C4ED9] text-white rounded-3xl shadow-xl w-full max-w-[480px] p-10">
        <form className="space-y-6">
          <div>
            <label className="block text-lg font-semibold mb-2">
              Enter Your E-mail
            </label>
            <input
              type="email"
              placeholder="example@email.com"
              className="w-full px-5 py-3 rounded-full border border-white bg-transparent placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-300"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold mb-2">
              Enter Your Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-5 py-3 rounded-full border border-white bg-transparent placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-300"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-300 text-black font-semibold text-lg py-3 rounded-full hover:bg-yellow-400 transition duration-200"
          >
            Login
          </button>

          <div className="flex items-center justify-between text-sm mt-3">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="accent-yellow-300" />
              <span>Remember me</span>
            </label>
            <a href="#" className="text-white hover:underline">
              Lost Password?
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
