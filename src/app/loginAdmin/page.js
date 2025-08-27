import { login } from "./action";

export default function LoginAdmin({ searchParams }) {
  const message = searchParams?.message;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-500 to-white">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <div className="flex flex-col items-center">
          <img 
            src="https://res.cloudinary.com/dp5fubzft/image/upload/v1742414954/dokter-removebg-preview_yom84u.png" 
            alt="Admin Logo" 
            className="w-28 mb-4"
          />
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Welcome Back Admin</h2>
          
          {message && (
            <div className="bg-green-50 border-l-4 border-green-500 text-green-700 p-3 rounded-md mb-4 w-full text-sm text-center">
              {message}
            </div>
          )}
          
          <form action={login} className="w-full">
            <div className="mb-4">
              <input 
                id="email"
                name="email"
                type="email" 
                placeholder="Email"
                required
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="mb-6">
              <input
                id="password"
                name="password" 
                type="password" 
                placeholder="Password"
                required
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <button 
              type="submit" 
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition duration-300"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
