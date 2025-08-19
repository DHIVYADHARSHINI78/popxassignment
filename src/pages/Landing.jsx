import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="w-[350px] bg-white rounded-xl shadow-md p-6 text-center">
        <h2 className="text-xl font-bold mb-2">Welcome to PopX</h2>
        <p className="text-gray-500 text-sm mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <Link to="/signup">
          <button className="w-full bg-purple-600 text-white py-2 rounded-md mb-3 hover:bg-purple-700">
            Create Account
          </button>
        </Link>

        <Link to="/login">
          <button className="w-full bg-purple-100 text-purple-700 py-2 rounded-md hover:bg-purple-200">
            Already Registered? Login
          </button>
        </Link>
      </div>
    </div>
  );
}
