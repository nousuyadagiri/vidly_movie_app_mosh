import React, { useState } from "react";

const LoginPage = () => {
  const [data, setData] = useState(null);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    return;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email.trim() || !form.password.trim()) {
      alert("Please fill all fields");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      alert("Enter a valid email");
      return;
    }

    if (form.password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    setData(form);

    console.log(form);

    setForm({
      email: "",
      password: "",
    });
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="mb-5">
        <div className="mb-4 d-flex flex-column gap-1">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="jon@gmail.com"
            value={form.email}
            onChange={handleChange}
          />
        </div>
        <div className="mb-4 d-flex flex-column gap-1">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="enter here..."
            value={form.password}
            onChange={handleChange}
          />
        </div>

        <button className="p-4 btn btn-primary" type="submit">
          submit
        </button>
      </form>

      <div>
        {data && (
          <div>
            <p>Email: {data.email}</p>
            <p>Password: {data.password}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
