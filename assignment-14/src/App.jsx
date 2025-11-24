import React, { useState, useEffect } from "react";

const App = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  function submit() {
    setErrors({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
  });
  setName("");
  setEmail("");
  setPassword("");
  setConfirmPassword("");
}


  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    let newErrors = {};

    newErrors.name = name.trim() === "" ? "Full Name is required" : "";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    newErrors.email = !emailRegex.test(email) ? "Invalid Email format" : "";

    newErrors.password =
      password.length < 6 ? "Password must be at least 6 characters" : "";

    newErrors.confirmPassword =
      confirmPassword !== password
        ? "Passwords do not match"
        : "";

    setErrors(newErrors);

    const noErrors = Object.values(newErrors).every((err) => err === "");
    const allFilled = name && email && password && confirmPassword;

    setIsFormValid(noErrors && allFilled);
  }, [name, email, password, confirmPassword]);

  const handleSubmit = (e) => {
    e.preventDefault();
    submit();
    alert("🎉 Form Submitted Successfully!");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-200">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 shadow-lg rounded-lg w-96 space-y-4"
      >
        <h1 className="text-2xl font-bold text-center text-blue-600">
          Registration Form
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        {errors.confirmPassword && (
          <p className="text-red-500 text-sm">{errors.confirmPassword}</p>
        )}

        <button
          type="submit"
          disabled={!isFormValid}
          className={`w-full py-2 rounded text-white transition ${
            isFormValid
              ? "bg-blue-500 hover:bg-blue-600"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default App;
