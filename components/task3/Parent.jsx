import React, { useState } from 'react';
import Child from './Child';

export default function Parent() {
  const [users, setUsers] = useState([]);

  const handleAddUser = (userData) => {
    setUsers([...users, userData]);
  };

  return (
    <div className=" bg-gray-50 py-10 px-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">User Directory</h1>

        <Child onUserSubmit={handleAddUser} />

        <div className="mt-10">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            Submitted Users
            <span className="ml-2 bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full">
              {users.length}
            </span>
          </h3>

          <div className="space-y-3">
            {users.length === 0 ? (
              <p className="text-gray-500 text-center italic">No users added yet.</p>
            ) : (
              users.map((user, index) => (
                <div
                  key={index}
                  className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-500 flex justify-between items-center"
                >
                  <span className="font-semibold text-gray-700">{user.name}</span>
                  <span className="text-gray-500 text-sm">{user.age} years old</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

