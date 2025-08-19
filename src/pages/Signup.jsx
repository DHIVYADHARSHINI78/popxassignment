
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [agency, setAgency] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    if (/^\d*$/.test(value) && value.length <= 10) {
      setPhone(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !phone || !email || !password || !company || !agency) {
      setError("⚠️ All fields are required!");
      return;
    }
    if (phone.length < 10) {
      setError("⚠️ Phone number must be 10 digits!");
      return;
    }

    const user = { name, phone, email, password, company, agency };
    localStorage.setItem("user", JSON.stringify(user));

    setError("");
    navigate("/login");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-[360px] bg-white p-6">
        <h2 className="text-[18px] font-semibold mb-4">
          Create your PopX account
        </h2>

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-3 text-sm focus:outline-none"
          />
          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={handlePhoneChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-3 text-sm focus:outline-none"
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-3 text-sm focus:outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-3 text-sm focus:outline-none"
          />
          <input
            type="text"
            placeholder="Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mb-3 text-sm focus:outline-none"
          />

          <div className="flex items-center gap-4 mb-6 text-sm">
            <p className="text-sm">Are you an Agency?</p>
            <label className="flex items-center gap-1">
              <input
                type="radio"
                name="agency"
                value="Yes"
                checked={agency === "Yes"}
                onChange={(e) => setAgency(e.target.value)}
              />
              Yes
            </label>
            <label className="flex items-center gap-1">
              <input
                type="radio"
                name="agency"
                value="No"
                checked={agency === "No"}
                onChange={(e) => setAgency(e.target.value)}
              />
              No
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 rounded-md text-sm hover:bg-purple-700"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}
