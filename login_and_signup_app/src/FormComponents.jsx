import React from "react";

function FormComponents({ formData, isLogin, onChange, onSubmit }) {
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      {!isLogin && (
        <>
          <label className="font-semibold" htmlFor="name">
            Name:
          </label>
          <input
            className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={onChange}
            placeholder="Enter your name"
            required
          />
        </>
      )}

      <label className="font-semibold" htmlFor="email">
        Email:
      </label>
      <input
        className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        type="email"
        id="email"
        name="email"
        value={formData.email}
        onChange={onChange}
        placeholder="Enter your email"
        required
      />

      <label className="font-semibold" htmlFor="password">
        Password:
      </label>
      <input
        className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        type="password"
        id="password"
        name="password"
        value={formData.password}
        onChange={onChange}
        placeholder="Enter your password"
        required
      />

      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 transition duration-200 text-white p-2 rounded mt-2"
      >
        {isLogin ? "Login" : "Signup"}
      </button>
    </form>
  );
}

export default FormComponents;
