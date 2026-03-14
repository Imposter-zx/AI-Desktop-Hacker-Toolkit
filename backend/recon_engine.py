import asyncio
from typing import List, Dict, Any
from .modules.registry import registry
from database import SessionLocal
# from .database import save_finding, save_scan # We will implement these helper functions next

class ReconManager:
    def __init__(self, target: str):
        self.target = target
        self.results = {}
        self.logs = []
        self.is_running = False

    async def run_all(self, module_ids: List[str] = None):
        """
        Runs multiple scanning modules in parallel.
        If module_ids is None, runs all available scanners.
        """
        if self.is_running:
            return {"error": "A scan is already in progress for this manager instance."}

        self.is_running = True
        self.logs.append(f"[INFO] Initializing Professional Recon Engine for {self.target}")
        
        available = registry.list_available_scanners()
        to_run = module_ids if module_ids else available
        
        tasks = []
        scanner_instances = []

        for mid in to_run:
            scanner_cls = registry.get_scanner(mid)
            if scanner_cls:
                instance = scanner_cls(self.target)
                scanner_instances.append(instance)
                tasks.append(instance.run())
            else:
                self.logs.append(f"[WARNING] Scanner ID '{mid}' not found in registry.")

        # Run all scanners concurrently
        self.logs.append(f"[INFO] Launching {len(tasks)} scanning modules...")
        await asyncio.gather(*tasks, return_exceptions=True)

        # Aggregate results and logs
        for instance in scanner_instances:
            data = instance.get_data()
            scanner_id = instance.__class__.__name__.lower().replace("scanner", "")
            self.results[scanner_id] = data["results"]
            self.logs.extend(data["logs"])

        self.is_running = False
        self.logs.append("[SUCCESS] Professional Recon completed.")
        
        return {
            "target": self.target,
            "results": self.results,
            "logs": self.logs
        }

async def start_recon(target: str, modules: List[str] = None):
    manager = ReconManager(target)
    return await manager.run_all(modules)
