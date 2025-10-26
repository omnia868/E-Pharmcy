export default function RegisterPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-50">
      <h1 className="text-3xl font-bold mb-6 text-green-800">Register Page</h1>
      <form className="bg-white p-6 rounded-xl shadow-md w-80">
        <input
          type="text"
          placeholder="Name"
          className="w-full mb-4 border rounded p-2"
        />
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
        <button className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700">
          Register
        </button>
      </form>
    </div>
  );
}
