from fastapi import FastAPI, UploadFile, File
from pydantic import BaseModel
from typing import List

# Import your core modules
from core.character_codex import CharacterCodex
from core.scene_architect import SceneArchitect
from core.synthesizer import FrameSynthesizer

app = FastAPI(title="The Convergence Engine API")

# Initialize Engine Modules
codex = CharacterCodex()
architect = SceneArchitect()
synthesizer = FrameSynthesizer()

class FrameRequest(BaseModel):
    project_id: str
    starting_frame_path: str
    action_prompt: str
    frame_count: int

@app.post("/api/module-a/ingest-manga")
async def ingest_manga(file: UploadFile = File(...)):
    """Module A: Upload chapter and extract character seeds."""
    file_content = await file.read()
    character_seeds = codex.extract_characters(file_content)
    return {"status": "success", "seeds_generated": len(character_seeds)}

@app.post("/api/module-b/extract-panels")
async def extract_panels(file: UploadFile = File(...)):
    """Module B: Break down manga page into panels via OpenCV."""
    file_content = await file.read()
    panels = architect.extract_panels(file_content)
    return {"status": "success", "panels_found": len(panels)}

@app.post("/api/module-c/synthesize-sequence")
async def synthesize_sequence(request: FrameRequest):
    """Module C: Frame-by-frame synthesis based on anchored keyframe."""
    sequence = synthesizer.generate_sequence(
        request.starting_frame_path, 
        request.action_prompt, 
        request.frame_count
    )
    return {"status": "success", "sequence_paths": sequence}