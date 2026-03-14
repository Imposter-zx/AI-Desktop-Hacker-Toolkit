import abc
from typing import Any, Dict, List

class BaseScanner(abc.ABC):
    """
    Abstract Base Class for all Scanning Modules.
    Ensures a consistent interface for the plugin system.
    """
    
    def __init__(self, target: str):
        self.target = target
        self.results: List[Dict[str, Any]] = []
        self.logs: List[str] = []

    @abc.abstractmethod
    async def run(self) -> Dict[str, Any]:
        """
        Main execution logic for the scanner. 
        Should populate self.results and return a summary dict.
        """
        pass

    def add_log(self, level: str, message: str):
        self.logs.append(f"[{level}] {message}")

    def get_data(self) -> Dict[str, Any]:
        return {
            "target": self.target,
            "results": self.results,
            "logs": self.logs
        }
