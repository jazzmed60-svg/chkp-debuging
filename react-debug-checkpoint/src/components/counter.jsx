import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg text-center">
      <h2 className="text-2xl font-bold mb-4">Counter</h2>

      <p className="text-3xl mb-4">{count}</p>

      <button
        onClick={() => setCount(count + 1)}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        Increase
      </button>
    </div>
  );
}

export default Counter;
