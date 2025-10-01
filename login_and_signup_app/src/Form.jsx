import React, { useState } from 'react'
import FormComponents from './FormComponents'

function Form() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (isLogin) {
      console.log("Logging in with:", formData.email, formData.password);
    } else {
      console.log("Signing up with:", formData);
    }
  }

  return (
    <div className="w-1/3 mx-auto my-20 p-10 border border-gray-300 rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-6">{isLogin ? "Login" : "Signup"}</h1>
      <FormComponents 
        formData={formData} 
        isLogin={isLogin} 
        onChange={handleChange} 
        onSubmit={handleSubmit}
      />
      <button 
        onClick={() => setIsLogin(!isLogin)} 
        className="text-blue-500 mt-4 underline"
      >
        {isLogin ? "Don’t have an account? Signup" : "Already have an account? Login"}
      </button>
    </div>
  );
}

export default Form;
