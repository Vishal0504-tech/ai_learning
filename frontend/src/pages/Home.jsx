import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import GoalInput from "../components/GoalInput";

export default function Home() {
  const [goal, setGoal] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const generate = async () => {
    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/generate",
        { goal }
      );

      navigate("/roadmap", {
        state: {
    roadmap: res.data.roadmap,
    id: res.data.id,
    completed: res.data.completed
  },
});
    } catch {
      alert("Something went wrong");
    }

    setLoading(false);
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-gray-100">
    <div className="bg-white p-10 rounded-xl shadow-lg w-full max-w-xl">

      <h1 className="text-3xl font-bold text-center">
        AI Learning Path Generator
      </h1>

      <p className="text-gray-500 text-center mt-2">
        Enter your goal and get a personalized roadmap
      </p>

      <GoalInput
        goal={goal}
        setGoal={setGoal}
        onGenerate={generate}
        loading={loading}
      />

    </div>
  </div>
);

}
