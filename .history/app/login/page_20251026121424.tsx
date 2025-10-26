"use client";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      {/* ===== Form Card ===== */}
      <div className="bg-[#6C4ED9] text-white rounded-[30px] shadow-2xl w-full max-w-[650px] h-auto py-10 px-10 md:px-14">
        {/* ===== Logo + Title ===== */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md">
            <span className="text-[#6C4ED9] font-extrabold text-2xl">M</span>
          </div>
          <h1 className="mt-6 text-4xl md:text-5xl font-extrabold text-black">
            Welcome Back!
          </h1>
        </div>

        {/* ===== Login Form ===== */}
        <form className="space-y-6 md:space-y-7">
          {/* Email */}
          <div>
            <label className="block text-base font-semibold mb-2">
              Enter Your E-mail
            </label>
            <input
              type="email"
              placeholder="example@email.com"
              className="w-full px-6 py-3 rounded-full border border-[#FFF27C] bg-transparent text-white placeholder-[#fff9d6] text-base focus:outline-none focus:ring-2 focus:ring-[#FFF27C]"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-base font-semibold mb-2">
              Enter Your Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-6 py-3 rounded-full border border-[#FFF27C] bg-transparent text-white placeholder-[#fff9d6] text-base focus:outline-none focus:ring-2 focus:ring-[#FFF27C]"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-[#FFF27C] text-black font-semibold text-lg py-3 rounded-full hover:bg-[#f8e962] transition"
          >
            Login
          </button>

          {/* Footer */}
          <div className="flex items-center justify-between mt-5 text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 accent-[#FFF27C]" />
              <span>Remember me</span>
            </label>
            <a href="#" className="underline text-white hover:text-[#FFF27C]">
              Lost Password?
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
