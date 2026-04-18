import React, { useState, useEffect } from 'react';

const Items = [
  'iPhone 15 Pro', 'Samsung Galaxy S24', 'MacBook Air M3',
  'Sony WH-1000XM5', 'Apple Watch Series 9', 'Nintendo Switch',
  'Logitech G Pro Mouse', 'Dell XPS 13', 'Kindle Paperwhite'
];

export default function Task4() {
  const [Search, setSearch] = useState('');
  const [filteredItems, setFilteredItems] = useState(Items);


  useEffect(() => {


    const handler = setTimeout(() => {
      const results = Items.filter(item =>
        item.toLowerCase().includes(Search.toLowerCase())
      );
      setFilteredItems(results);

    }, 500);

    return () => clearTimeout(handler);
  }, [Search]);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">

        <div className="p-6 border-b border-slate-50">
          <h1 className="text-2xl font-bold text-slate-800 mb-4">Product Search</h1>
          <div className="relative">
            <input
              type="text"
              placeholder="Search Items..."
              className="w-full pl-12 pr-4 py-3 bg-slate-100 border-none rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none text-slate-700"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>


        <div className="max-h-90 overflow-y-auto">
          {filteredItems.length > 0 ? (
            <ul >
              {filteredItems.map((item, index) => (
                <li
                  key={index}
                  className="px-6 py-4 hover:bg-blue-50 transition-colors cursor-pointer text-slate-600 font-medium flex items-center"
                >
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-10 text-center text-slate-400">
              <p>No Items found for "{Search}"</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}