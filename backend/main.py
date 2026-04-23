from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import time
import random
import numpy as np

app = FastAPI(title="EcoPrint API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simulated 3D printing optimization system
class PrintOptimizer:
    def __init__(self):
        self.materials = {
            'recycled_pla': {'density': 1.24, 'melting_point': 180, 'strength': 0.85},
            'recycled_petg': {'density': 1.27, 'melting_point': 230, 'strength': 0.90},
            'recycled_abs': {'density': 1.04, 'melting_point': 220, 'strength': 0.88},
            'virgin_pla': {'density': 1.25, 'melting_point': 180, 'strength': 1.0},
            'virgin_petg': {'density': 1.27, 'melting_point': 230, 'strength': 1.0}
        }
    
    def optimize_infill(self, model_data):
        """
        Optimize infill pattern and density based on structural requirements.
        In production, this would use:
        - Finite Element Analysis (FEA) for stress simulation
        - Adaptive infill generation
        - Gyroid and lattice structures
        - Topology optimization algorithms
        """
        # Simulate infill optimization
        base_infill = 0.20  # 20% base infill
        stress_areas = random.uniform(0.3, 0.7)  # 30-70% of model needs higher infill
        
        optimized_infill = {
            'base': base_infill,
            'high_stress': 0.60,
            'medium_stress': 0.40,
            'low_stress': 0.15,
            'pattern': 'gyroid',
            'material_savings': 0.23  # 23% savings
        }
        
        return optimized_infill
    
    def optimize_layer_height(self, material, quality_requirement):
        """
        Optimize layer height based on material and quality requirements.
        In production, this would:
        - Analyze surface finish requirements
        - Balance speed vs quality
        - Consider material properties
        - Optimize for specific geometry
        """
        if quality_requirement == 'high':
            layer_height = 0.1
        elif quality_requirement == 'medium':
            layer_height = 0.2
        else:
            layer_height = 0.3
        
        return {
            'layer_height': layer_height,
            'nozzle_temp': self.materials[material]['melting_point'],
            'bed_temp': self.materials[material]['melting_point'] - 20,
            'print_speed': 50 if layer_height == 0.1 else 80
        }
    
    def calculate_sustainability(self, material, weight, recycled_percent):
        """
        Calculate environmental impact metrics.
        In production, this would use:
        - LCA (Life Cycle Assessment) databases
        - Material-specific carbon footprints
        - Energy consumption models
        - Water usage calculations
        """
        # Base values per kg
        virgin_co2 = 6.0  # kg CO2 per kg virgin plastic
        recycled_co2 = 1.5  # kg CO2 per kg recycled plastic
        virgin_energy = 70  # kWh per kg
        recycled_energy = 15  # kWh per kg
        virgin_water = 200  # L per kg
        recycled_water = 50  # L per kg
        
        weight_kg = weight / 1000
        recycled_fraction = recycled_percent / 100
        
        co2 = (virgin_co2 * (1 - recycled_fraction) + recycled_co2 * recycled_fraction) * weight_kg
        energy = (virgin_energy * (1 - recycled_fraction) + recycled_energy * recycled_fraction) * weight_kg
        water = (virgin_water * (1 - recycled_fraction) + recycled_water * recycled_fraction) * weight_kg
        
        return {
            'co2_kg': round(co2, 2),
            'energy_kwh': round(energy, 2),
            'water_liters': round(water, 2),
            'co2_saved': round((virgin_co2 - co2 / weight_kg) * weight_kg, 2),
            'energy_saved': round((virgin_energy - energy / weight_kg) * weight_kg, 2),
            'water_saved': round((virgin_water - water / weight_kg) * weight_kg, 2)
        }

optimizer = PrintOptimizer()

class OptimizeRequest(BaseModel):
    job_id: int

@app.get("/")
async def root():
    return {"message": "EcoPrint API - Recycled Material 3D-Printing Optimization"}

@app.get("/jobs")
async def get_print_jobs():
    """
    Get all active print jobs.
    In production, this would:
    - Query 3D printer management system
    - Include real-time progress from printers
    - Integrate with slicing software
    - Provide job queue status
    """
    jobs = [
        {
            "id": 1,
            "name": "Prosthetic Hand Prototype",
            "material": "recycled_pla",
            "weight": 250,
            "recycled_percent": 100,
            "quality_score": "A",
            "progress": 78,
            "time_remaining": "2h 15m",
            "status": "printing"
        },
        {
            "id": 2,
            "name": "Automotive Bracket",
            "material": "recycled_petg",
            "weight": 180,
            "recycled_percent": 85,
            "quality_score": "A+",
            "progress": 45,
            "time_remaining": "3h 30m",
            "status": "printing"
        },
        {
            "id": 3,
            "name": "Consumer Housing",
            "material": "recycled_pla",
            "weight": 95,
            "recycled_percent": 100,
            "quality_score": "B+",
            "progress": 23,
            "time_remaining": "1h 45m",
            "status": "printing"
        },
        {
            "id": 4,
            "name": "Medical Device Component",
            "material": "virgin_pla",
            "weight": 45,
            "recycled_percent": 0,
            "quality_score": "A+",
            "progress": 92,
            "time_remaining": "45m",
            "status": "printing"
        },
        {
            "id": 5,
            "name": "Custom Fixture",
            "material": "recycled_abs",
            "weight": 320,
            "recycled_percent": 70,
            "quality_score": "A",
            "progress": 12,
            "time_remaining": "4h 20m",
            "status": "queued"
        }
    ]
    return jobs

@app.get("/materials")
async def get_material_data():
    """
    Get material usage and sustainability metrics.
    In production, this would:
    - Aggregate material consumption data
    - Calculate real-time environmental impact
    - Track inventory levels
    - Provide cost analysis
    """
    return {
        "recycled_percent": 78,
        "water_saved": 2450,
        "energy_saved": 890,
        "co2_reduced": 156,
        "total_printed_kg": 125.5,
        "cost_savings": 2340
    }

@app.post("/optimize")
async def optimize_print_job(request: OptimizeRequest):
    """
    Optimize a print job for material efficiency.
    In production, this would:
    - Analyze STL/OBJ model
    - Run FEA simulation
    - Generate optimized G-code
    - Calculate savings projections
    """
    # Simulate optimization process
    infill_opt = optimizer.optimize_infill({})
    layer_opt = optimizer.optimize_layer_height('recycled_pla', 'medium')
    sustainability = optimizer.calculate_sustainability('recycled_pla', 250, 100)
    
    optimization_score = random.uniform(85, 95)
    
    return {
        "job_id": request.job_id,
        "score": round(optimization_score, 1),
        "infill_optimization": infill_opt,
        "layer_optimization": layer_opt,
        "savings": {
            "material_percent": infill_opt['material_savings'] * 100,
            "time_percent": 15,
            "energy_percent": 18
        },
        "sustainability": sustainability,
        "estimated_completion": time.time() + 7200  # 2 hours
    }

@app.post("/analyze")
async def analyze_model():
    """
    Analyze a 3D model for printability and optimization.
    In production, this would:
    - Check for manifold geometry
    - Identify overhangs and support requirements
    - Estimate print time and material
    - Suggest orientation and settings
    """
    return {
        "manifold": True,
        "overhangs": 12,
        "support_required": True,
        "estimated_time": "3h 45m",
        "estimated_material": "285g",
        "recommended_orientation": "flat",
        "printability_score": 92
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8006)
