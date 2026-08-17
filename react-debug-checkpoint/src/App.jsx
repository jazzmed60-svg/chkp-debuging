import Counter from "./components/Counter";
import User from "./components/User";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-center mb-10">
        React Debugging Checkpoint
      </h1>

      <div className="max-w-md mx-auto space-y-6">
        <User name="Jazil" profession="Frontend Developer" />

        <Counter />
      </div>
    </div>
  );
}

export default App;
