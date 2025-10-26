export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-50">
      <h1 className="text-3xl font-bold mb-6 text-blue-800">Login Page</h1>
      <form className="bg-white p-6 rounded-xl shadow-md w-80">
        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 border rounded p-2"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 border rounded p-2"
        />
        <button className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700">
          Login
        </button>
      </form>
    </div>
  );
}
