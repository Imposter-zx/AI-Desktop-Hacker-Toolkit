import importlib
import inspect
import os
from typing import Dict, Type, List
from .base_module import BaseScanner

class ModuleRegistry:
    def __init__(self, modules_dir: str = "modules"):
        self.modules_dir = modules_dir
        self.scanners: Dict[str, Type[BaseScanner]] = {}
        self._discover_modules()

    def _discover_modules(self):
        """
        Dynamically discovers and loads all scanner classes in the modules directory.
        """
        # Get absolute path to modules dir
        base_path = os.path.dirname(os.path.abspath(__file__))
        
        for filename in os.listdir(base_path):
            if filename.endswith(".py") and filename not in ["__init__.py", "base_module.py", "registry.py"]:
                module_name = filename[:-3]
                try:
                    # Import module dynamically
                    module = importlib.import_module(f".{module_name}", package="modules")
                    
                    # Find all classes that inherit from BaseScanner
                    for name, obj in inspect.getmembers(module):
                        if inspect.isclass(obj) and issubclass(obj, BaseScanner) and obj is not BaseScanner:
                            # Use a lowercase version of the class name or a specific ID attribute if added later
                            scanner_id = module_name.split("_")[0] # e.g., 'header' from 'header_scanner'
                            self.scanners[scanner_id] = obj
                except Exception as e:
                    print(f"Failed to load module {module_name}: {e}")

    def get_scanner(self, scanner_id: str) -> Type[BaseScanner]:
        return self.scanners.get(scanner_id)

    def list_available_scanners(self) -> List[str]:
        return list(self.scanners.keys())

# Singleton instance
registry = ModuleRegistry()
