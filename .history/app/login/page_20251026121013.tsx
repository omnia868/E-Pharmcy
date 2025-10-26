"use client";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-start md:items-center justify-center bg-white px-4 py-12">
      {/* Logo + Title */}
      <div className="w-full max-w-[900px] text-center">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 md:w-16 md:h-16 bg-[#6C4ED9] rounded-full flex items-center justify-center shadow-md">
            <span className="text-[#FFF27C] font-extrabold text-lg md:text-2xl">M</span>
          </div>

          <h1 className="mt-4 text-4xl md:text-6xl font-extrabold text-black">Welcome Back !</h1>
        </div>

        {/* Centered form card */}
        <div className="mx-auto">
          <div className="bg-[#6C4ED9] text-white rounded-[28px] shadow-2xl w-full max-w-[550px] p-10 md:p-12 border-[4px] border-white">
            <form className="space-y-6">
              {/* Email */}
              <div>
                <label className="block text-sm md:text-base font-semibold mb-2">Enter Your E-mail</label>
                <input
                  type="email"
                  placeholder="example@email.com"
                  className="w-full rounded-full px-6 py-4 bg-transparent border-[1px] border-[#FFF27C] placeholder-[#fff9d6] text-white text-sm md:text-base focus:outline-none"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm md:text-base font-semibold mb-2">Enter Your Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full rounded-full px-6 py-4 bg-transparent border-[1px] border-[#FFF27C] placeholder-[#fff9d6] text-white text-sm md:text-base focus:outline-none"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full mt-2 bg-[#FFF27C] text-black font-semibold text-base md:text-lg py-3 md:py-4 rounded-full hover:bg-[#f7e85f] transition"
              >
                Login
              </button>

              {/* Footer row */}
              <div className="flex items-center justify-between mt-4 text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 accent-[#FFF27C]" />
                  <span className="text-white">Remember me</span>
                </label>
                <a href="#" className="text-white underline">
                  Lost Password?
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
