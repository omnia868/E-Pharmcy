"use client";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-6 md:px-12">
      {/* ===== Logo + Title ===== */}
      <div className="flex flex-col items-center mb-10 md:mb-14 text-center">
        <div className="flex items-center space-x-2 mb-3">
          {/* Logo icon */}
          <div className="w-10 h-10 md:w-12 md:h-12 bg-[#6C4ED9] rounded-full flex items-center justify-center shadow-md">
            <span className="text-yellow-300 font-extrabold text-xl md:text-2xl">
              M
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold">
            <span className="text-black">Med</span>
            <span className="text-[#6C4ED9]">Zone</span>
          </h1>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold text-black mt-4">
          Welcome Back!
        </h2>
      </div>

      {/* ===== Login Form ===== */}
      <div className="bg-[#6C4ED9] text-white rounded-[25px] md:rounded-[30px] shadow-2xl w-full max-w-[90%] sm:max-w-[400px] md:max-w-[480px] lg:max-w-[500px] p-8 sm:p-10 md:p-12">
        <form className="space-y-6 md:space-y-8">
          <div>
            <label className="block text-base md:text-lg font-semibold mb-2">
              Enter Your E-mail
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-5 md:px-6 py-3 md:py-4 rounded-full border border-white bg-transparent placeholder-gray-200 text-white focus:outline-none focus:ring-2 focus:ring-yellow-300 text-sm md:text-base"
            />
          </div>

          <div>
            <label className="block text-base md:text-lg font-semibold mb-2">
              Enter Your Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-5 md:px-6 py-3 md:py-4 rounded-full border border-white bg-transparent placeholder-gray-200 text-white focus:outline-none focus:ring-2 focus:ring-yellow-300 text-sm md:text-base"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#FFF27C] text-black font-semibold text-base md:text-lg py-3 md:py-4 rounded-full hover:bg-[#fbe96a] transition duration-200 shadow-md"
          >
            Login
          </button>

          <div className="flex flex-col sm:flex-row items-center justify-between text-xs md:text-sm mt-4 gap-2 sm:gap-0">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="accent-yellow-300 w-4 h-4" />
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
