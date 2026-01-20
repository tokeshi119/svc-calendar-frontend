import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          SVC Calendar Frontend
        </h1>
        <p className="text-gray-600 mb-6">React + TypeScript + Tailwind CSS</p>
        <div className="flex flex-col items-center gap-4">
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition-colors"
            onClick={() => setCount((count) => count + 1)}
          >
            count is {count}
          </button>
          <p className="text-sm text-gray-500">
            Edit{" "}
            <code className="bg-gray-100 px-1 py-0.5 rounded">src/App.tsx</code>{" "}
            and save to test HMR
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
