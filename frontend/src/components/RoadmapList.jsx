export default function RoadmapList({ roadmap }) {
  if (!roadmap.length)
    return <p>No roadmap generated</p>;

  return (
    <div className="space-y-4 mt-6">
      {roadmap.map((step, i) => (
        <div
          key={i}
          className="p-4 bg-white rounded-lg shadow border"
        >
          <p className="font-medium">
            Step {i + 1}
          </p>
          <p className="text-gray-600">
            {step}
          </p>
        </div>
      ))}
    </div>
  );
}
