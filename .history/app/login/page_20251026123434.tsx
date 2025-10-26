"use client";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      {/* ===== Logo & Site Name ===== */}
      <div className="flex flex-col items-center mb-4">
        <div className="w-16 h-16 bg-[#6C4ED9] rounded-full flex items-center justify-center shadow-md">
          <span className="text-white font-extrabold text-2xl">💊</span>
        </div>
        <h2 className="mt-3 text-2xl font-extrabold text-[#6C4ED9] tracking-wide">
          E-Pharmacy
        </h2>
      </div>

      {/* ===== Title ===== */}
      <h1 className="text-4xl font-bold text-[#6C4ED9] mb-6">
        Welcome Back!
      </h1>

      {/* ===== Purple Login Form (Only This Area) ===== */}
      <div className="bg-[#6C4ED9] text-white rounded-[25px] shadow-xl 
                      w-full max-w-[520px] py-8 px-8 md:px-10">
        <form className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-base font-semibold mb-2 text-white">
              Enter Your E-mail
            </label>
            <input
              type="email"
              placeholder="example@email.com"
              className="w-full px-5 py-3 rounded-full border border-[#FFF27C] bg-transparent 
                         text-white placeholder-[#fff9d6] text-base 
                         focus:outline-none focus:ring-2 focus:ring-[#FFF27C]"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-base font-semibold mb-2 text-white">
              Enter Your Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-5 py-3 rounded-full border border-[#FFF27C] bg-transparent 
                         text-white placeholder-[#fff9d6] text-base 
                         focus:outline-none focus:ring-2 focus:ring-[#FFF27C]"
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
          <div className="flex items-center justify-between mt-4 text-sm text-white">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 accent-[#FFF27C]" />
              <span>Remember me</span>
            </label>
            <a href="#" className="underline hover:text-[#FFF27C]">
              Lost Password?
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
