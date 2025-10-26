"use client";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-50 to-green-50">
      <div className="flex bg-white rounded-3xl shadow-lg overflow-hidden max-w-4xl w-full">
        {/* الجزء اليسار - ممكن تحطي فيه صورة بعدين */}
        <div className="hidden md:flex w-1/2 bg-gradient-to-br from-green-400 to-blue-500 items-center justify-center text-white text-3xl font-bold p-8">
          💊 Pharmacy Login
        </div>

        {/* الجزء اليمين - الفورم */}
        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-4xl font-bold text-center text-green-600 mb-6">
            Welcome Back
          </h2>
          <form className="space-y-5">
            <div>
              <label className="block text-gray-700 text-lg mb-2">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-lg mb-2">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-500 text-white text-lg font-semibold py-3 rounded-xl hover:bg-green-600 transition duration-200"
            >
              Login
            </button>
          </form>

          <p className="text-center text-gray-600 text-sm mt-6">
            Don’t have an account?{" "}
            <a href="/register" className="text-green-600 font-semibold hover:underline">
              Register
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
