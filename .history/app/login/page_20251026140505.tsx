"use client";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      {/* ===== Purple Form Card ===== */}
      <div className="bg-[#6C4ED9] text-white rounded-[25px] 
                      w-full max-w-[480px] py-10 px-8 md:px-10 border border-white
                      shadow-[0_0_0_rgba(0,0,0,0)]">
        {/* ===== Logo + Title ===== */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md">
            <span className="text-[#6C4ED9] font-extrabold text-2xl">M</span>
          </div>
          <h1 className="mt-5 text-4xl font-extrabold text-white text-center">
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
              className="w-full px-5 py-3 rounded-full border border-white bg-white text-[#333] placeholder-[#aaa] text-base focus:outline-none focus:ring-2 focus:ring-white"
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
              className="w-full px-5 py-3 rounded-full border border-white bg-white text-[#333] placeholder-[#aaa] text-base focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-white text-[#6C4ED9] font-semibold text-lg py-3 rounded-full hover:bg-[#f2f2f2] transition"
          >
            Login
          </button>

          {/* Footer */}
          <div className="flex items-center justify-between mt-4 text-sm text-white">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 accent-white" />
              <span>Remember me</span>
            </label>
            <a href="#" className="underline hover:text-[#f2f2f2]">
              Lost Password?
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
