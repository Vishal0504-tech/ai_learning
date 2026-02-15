from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
from bson.objectid import ObjectId
import requests
import json



# load_dotenv()
# client_ai = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))




app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB Connection
client = MongoClient("mongodb://localhost:27017/")
db = client["ai_learning"]
collection = db["roadmaps"]

@app.post("/generate")
def generate(data: dict):
    goal = data["goal"]

    prompt = f"""
You are an expert AI career mentor.

Create a COMPLETE detailed roadmap to become a Full Stack AI Engineer.

Requirements:
- Include timeline in months
- Beginner to Advanced
- Mention exact skills
- Mention tools
- Mention frameworks
- Mention projects to build
- Mention interview preparation
- Mention deployment knowledge

Structure output STRICTLY as JSON like this:

[
  {{
    "phase": "Month 1-2",
    "focus": "Programming Foundations",
    "topics": [
      "Python basics",
      "Data structures",
      "OOP",
      "Git and GitHub"
    ],
    "project": "Build CLI based mini project"
  }}
]

DO NOT write explanation.
ONLY return valid JSON.
"""

    response = requests.post(
        "http://localhost:11434/api/generate",
        json={
            "model": "llama3",
            "prompt": prompt,
            "stream": False
        }
    )

    result_text = response.json()["response"]

    try:
        roadmap = json.loads(result_text)
    except:
        roadmap = [
            f"Learn basics of {goal}",
            f"Practice intermediate {goal}",
            f"Build projects using {goal}"
        ]

    result = collection.insert_one({
        "goal": goal,
        "roadmap": roadmap,
        "completed": []
    })

    return {
        "roadmap": roadmap,
        "id": str(result.inserted_id),
        "completed": []
    }



@app.get("/roadmap/{id}")
def get_roadmap(id: str):
    data = collection.find_one({"_id": ObjectId(id)})
    
    return {
        "goal": data["goal"],
        "roadmap": data["roadmap"]
    }
@app.put("/roadmap/{id}/complete")
def update_progress(id: str, data: dict):
    step_index = data["step"]

    collection.update_one(
        {"_id": ObjectId(id)},
        {"$addToSet": {"completed": step_index}}
    )

    return {"message": "Step marked complete"}
