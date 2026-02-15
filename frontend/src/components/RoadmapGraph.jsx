import ReactFlow, {
  Background,
  Controls
} from "reactflow";
import "reactflow/dist/style.css";

export default function RoadmapGraph({
  roadmap,
  completed,
  onComplete
}) {

  const nodes = roadmap.map((step, index) => ({
    id: `${index}`,
    data: {
  label: `${step.phase}\n${step.focus}\nProject: ${step.project}`
},


    position: { x: index * 250, y: 100 },
    style: {
      padding: 10,
      borderRadius: 8,
      border: "1px solid #ddd",
      background: completed.includes(index)
        ? "#bbf7d0"
        : "#ffffff",
      cursor: "pointer"
    }
  }));

  const edges = roadmap.slice(1).map((_, index) => ({
    id: `e${index}-${index + 1}`,
    source: `${index}`,
    target: `${index + 1}`,
    animated: true
  }));

  return (
    <div style={{ height: 400, marginTop: 20 }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        onNodeClick={(event, node) =>
          onComplete(parseInt(node.id))
        }
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
