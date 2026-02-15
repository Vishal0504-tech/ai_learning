import { useLocation, useNavigate } from "react-router-dom";
import RoadmapList from "../components/RoadmapList";
import RoadmapGraph from "../components/RoadmapGraph";
import { useState } from "react";
import axios from "axios";


export default function Roadmap() {
  const location = useLocation();
  const navigate = useNavigate();

  const roadmap = location.state?.roadmap || [];
  const id = location.state?.id;
const [completed, setCompleted] = useState(
  location.state?.completed || []
);
const markComplete = async (index) => {
  if (completed.includes(index)) return;

  await axios.put(
    `http://127.0.0.1:8000/roadmap/${id}/complete`,
    { step: index }
  );

  setCompleted([...completed, index]);
};
const progress =
  roadmap.length === 0
    ? 0
    : Math.round((completed.length / roadmap.length) * 100);



  return (
    
  <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">


    <div className="max-w-2xl mx-auto">

      <h2 className="text-2xl font-bold">
        Your Learning Roadmap
      </h2>
      <div className="mt-6">

  <div className="flex justify-between mb-2">
    <span className="font-medium">
      Progress
    </span>
    <span className="font-medium">
      {progress}%
    </span>
    {progress === 100 && (
  <div className="mt-4 p-4 bg-green-100 text-green-700 rounded-lg">
    🎉 Congratulations! You completed this roadmap!
  </div>
)}

  </div>

  <div className="w-full bg-gray-200 rounded-full h-4">
    <div
      className="bg-green-500 h-4 rounded-full transition-all duration-500"
      style={{ width: `${progress}%` }}
    ></div>
  </div>

</div>


      <RoadmapGraph
  roadmap={roadmap}
  completed={completed}
  onComplete={markComplete}
/>



      <button
        className="mt-6 bg-gray-800 text-white px-4 py-2 rounded"
        onClick={() => navigate("/")}
      >
        Back
      </button>

    </div>

  </div>
);

}
