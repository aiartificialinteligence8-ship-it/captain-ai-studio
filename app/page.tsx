export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      <h1 className="text-5xl font-bold text-blue-500">
        Captain AI Studio
      </h1>

      <p className="mt-4 text-xl text-gray-300">
        Welcome to Your AI Content Creation Platform
      </p>

      <button className="mt-8 bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700">
        Get Started
      </button>
    </main>
  );
}