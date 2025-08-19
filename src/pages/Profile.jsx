import { useEffect, useState } from "react";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="w-[350px] bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-bold mb-4">Account Settings</h2>

        {user ? (
          <div>
            <p className="font-medium text-xl mb-2">{user.name}</p>
            <p className="text-gray-500">{user.email}</p>
            <p className="text-gray-600 text-sm mt-4">
              Welcome {user.name}, thanks for creating your PopX account!
            </p>
          </div>
        ) : (
          <p className="text-gray-500">No user data found.</p>
        )}
      </div>
    </div>
  );
}
