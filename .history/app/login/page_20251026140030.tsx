"use client";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      {/* ===== White Form Card ===== */}
      <div className="bg-white text-[#6C4ED9] rounded-[25px] shadow-[0_8px_25px_rgba(108,78,217,0.15)] 
                      w-full max-w-[480px] py-10 px-8 md:px-10 border border-[#f2f2f2]">
        {/* ===== Logo + Title ===== */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 bg-[#6C4ED9] rounded-full flex items-center justify-center shadow-md">
            <span className="text-white font-extrabold text-2xl">M</span>
          </div>
          <h1 className="mt-5 text-4xl font-extrabold text-[#6C4ED9] text-center">
            Welcome Back!
          </h1>
        </div>

        {/* ===== Login Form ===== */}
        <form className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-base font-semibold mb-2">
              Enter Your E-mail
            </label>
            <input
              type="email"
              placeholder="example@email.com"
              className="w-full px-5 py-3 rounded-full border border-[#6C4ED9] bg-transparent text-[#333] placeholder-[#aaa] text-base focus:outline-none focus:ring-2 focus:ring-[#6C4ED9]"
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
              className="w-full px-5 py-3 rounded-full border border-[#6C4ED9] bg-transparent text-[#333] placeholder-[#aaa] text-base focus:outline-none focus:ring-2 focus:ring-[#6C4ED9]"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-[#6C4ED9] text-white font-semibold text-lg py-3 rounded-full hover:bg-[#5b3ec4] transition"
          >
            Login
          </button>

          {/* Footer */}
          <div className="flex items-center justify-between mt-4 text-sm text-[#6C4ED9]">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 accent-[#6C4ED9]" />
              <span>Remember me</span>
            </label>
            <a href="#" className="underline hover:text-[#5b3ec4]">
              Lost Password?
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
