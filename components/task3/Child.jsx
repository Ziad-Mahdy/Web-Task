import React, { useState } from 'react';

export default function Child({ onUserSubmit }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [errorName, setErrorName] = useState('');
  const [errorAge, setErrorAge] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    let Error = false;

    if (!name.trim()) {
      setErrorName('Name is required');
      Error = true;
    } else {
      setErrorName('');
    }

    if (!age || Number(age) <= 18) {
      setErrorAge('Age must be a number greater than 18');
      Error = true;
    } else {
      setErrorAge('');
    }

    if (!Error) {
      onUserSubmit({ name, age });
      setName('');
      setAge('');
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">User Information</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input 
            type="text" 
            placeholder="Full Name" 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
          {errorName && <p className="text-red-500 text-sm font-medium">{errorName}</p>}
        <div>
          <input type="number" 
            placeholder="Age" 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>
        
        {errorAge && <p className="text-red-500 text-sm font-medium">{errorAge}</p>}
        
        <button 
          type="submit" 
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors shadow-sm"
        >
          Add User
        </button>
      </form>
    </div>
  );
};

