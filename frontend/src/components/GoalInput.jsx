export default function GoalInput({ goal, setGoal, onGenerate, loading }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 mt-6">
      <input
        className="flex-1 border rounded-lg p-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
        placeholder="Enter your learning goal..."
      />

      <button
        className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition"
        onClick={onGenerate}
      >
        {loading ? "Generating..." : "Generate"}
      </button>
    </div>
  );
}
