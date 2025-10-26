"use client";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#6C4ED9] via-[#7E5BF9] to-[#8B6DFB] px-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-[420px] h-auto md:h-[550px] flex flex-col justify-center p-8 md:p-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#6C4ED9] mb-8">
          Login
        </h2>

        <form className="space-y-8">
          <div>
            <label className="block text-gray-700 text-base md:text-lg mb-3">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#6C4ED9] outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 text-base md:text-lg mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#6C4ED9] outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#6C4ED9] text-white text-lg font-semibold py-3 rounded-xl hover:bg-[#5b3cc9] transition duration-200"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-600 text-sm mt-8">
          Don’t have an account?{" "}
          <a
            href="/register"
            className="text-[#6C4ED9] font-semibold hover:underline"
          >
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
