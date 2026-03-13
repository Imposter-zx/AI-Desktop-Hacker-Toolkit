import httpx
import json
from enum import Enum
from typing import Dict, Any, Optional

class AIProvider(Enum):
    OLLAMA = "ollama"
    OPENAI = "openai"

class AIExplainer:
    def __init__(self, provider: AIProvider = AIProvider.OLLAMA, 
                 ollama_url: str = "http://localhost:11434", 
                 openai_key: Optional[str] = None):
        self.provider = provider
        self.ollama_url = ollama_url
        self.openai_key = openai_key
        
    async def explain_vulnerability(self, vuln_title: str, context: str) -> Dict[str, Any]:
        prompt = f"Explain the security vulnerability '{vuln_title}' simply, including its impact and mitigation. Context: {context}"
        
        if self.provider == AIProvider.OLLAMA:
            return await self._call_ollama(prompt)
        elif self.provider == AIProvider.OPENAI and self.openai_key:
            return await self._call_openai(prompt)
        else:
            return {"error": "Invalid provider or missing API key", "text": "AI Explanation unavailable."}

    async def _call_ollama(self, prompt: str) -> Dict[str, Any]:
        url = f"{self.ollama_url}/api/generate"
        payload = {
            "model": "llama3",
            "prompt": prompt,
            "stream": False
        }
        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                res = await client.post(url, json=payload)
                data = res.json()
                return {"text": data.get("response", "No response"), "source": "ollama"}
        except Exception as e:
            return {"error": str(e), "text": "Failed to connect to local Ollama instance."}
            
    async def _call_openai(self, prompt: str) -> Dict[str, Any]:
        url = "https://api.openai.com/v1/chat/completions"
        headers = {
            "Authorization": f"Bearer {self.openai_key}",
            "Content-Type": "application/json"
        }
        payload = {
            "model": "gpt-4o",
            "messages": [{"role": "user", "content": prompt}]
        }
        try:
            async with httpx.AsyncClient(timeout=15.0) as client:
                res = await client.post(url, json=payload, headers=headers)
                data = res.json()
                return {"text": data["choices"][0]["message"]["content"], "source": "openai"}
        except Exception as e:
            return {"error": str(e), "text": "Failed to connect to OpenAI API."}
