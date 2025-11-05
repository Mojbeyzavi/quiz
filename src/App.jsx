import React from "react";
import Quiz from "./components/Quiz.jsx";

export default function App() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <div className="w-full max-w-xl">
        <Quiz />
      </div>
    </main>
  );
}
