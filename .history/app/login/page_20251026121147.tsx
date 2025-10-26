"use client";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-[500px] bg-[#6C4ED9] text-white rounded-3xl shadow-2xl p-10 md:p-12">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md">
            <span className="text-[#6C4ED9] font-extrabold text-2xl">M</span>
          </div>
          <h1 className="mt-6 text-4xl font-extrabold text-black">
            Welcome Back!
          </h1>
        </div>

        <form className="space-y-6">
          <div>
            <label className="block text-base font-semibold mb-2">Email</label>
            <input
              type="email"
              placeholder="example@email.com"
              className="w-full px-6 py-4 rounded-full border border-[#FFF27C] bg-transparent text-white placeholder-[#fff9d6] focus:outline-none focus:ring-2 focus:ring-[#FFF27C]"
            />
          </div>

          <div>
            <label className="block text-base font-semibold mb-2">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-6 py-4 rounded-full border border-[#FFF27C] bg-transparent text-white placeholder-[#fff9d6] focus:outline-none focus:ring-2 focus:ring-[#FFF27C]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-[#FFF27C] text-black font-semibold rounded-full hover:bg-[#f6e75c] transition"
          >
            Login
          </button>

          <div className="flex items-center justify-between text-sm mt-5">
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
