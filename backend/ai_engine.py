import httpx
import json
from typing import Dict, Any, List

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL_NAME = "llama3" # Default, can be adjusted

class AIEngine:
    """
    AI Intelligence Engine.
    Interfaces with local LLMs (via Ollama) or external APIs 
    to provide security insights and report drafting.
    """
    
    @staticmethod
    async def generate_explanation(issue: Dict[str, Any]) -> str:
        prompt = f"""
        You are a senior security researcher. Explain this vulnerability in detail:
        Title: {issue.get('title')}
        Category: {issue.get('category')}
        Description: {issue.get('description')}
        
        Provide:
        1. A clear technical explanation.
        2. A real-world attack scenario.
        3. Detailed mitigation steps.
        
        Keep it professional and concise.
        """
        return await AIEngine._query_ollama(prompt)

    @staticmethod
    async def draft_bug_report(target: str, findings: List[Dict[str, Any]]) -> str:
        findings_summary = "\n".join([f"- {f.get('title')} ({f.get('severity')})" for f in findings])
        prompt = f"""
        Generate a professional Bug Bounty Report for the following target: {target}
        
        Findings:
        {findings_summary}
        
        The report must include:
        - Executive Summary
        - Detailed Technical Findings
        - Step-by-step Reproduction (generic)
        - Impact Assessment
        - Recommended Remediation
        - CVSS Scores for each.
        
        Use Markdown formatting.
        """
        return await AIEngine._query_ollama(prompt)

    @staticmethod
    async def get_tech_hints(tech_name: str) -> str:
        prompt = f"""
        As a security expert, identify typical attack vectors, known misconfigurations, 
        and common vulnerabilities associated with the following technology: {tech_name}.
        Focus on how a pentester would approach this target.
        """
        return await AIEngine._query_ollama(prompt)

    @staticmethod
    async def _query_ollama(prompt: str) -> str:
        try:
            payload = {
                "model": MODEL_NAME,
                "prompt": prompt,
                "stream": False
            }
            async with httpx.AsyncClient(timeout=60.0) as client:
                resp = await client.post(OLLAMA_URL, json=payload)
                if resp.status_code == 200:
                    return resp.json().get("response", "No AI response generated.")
                else:
                    return f"AI Engine Error (Ollama status {resp.status_code})"
        except Exception as e:
            return f"AI Engine Offline: {str(e)}. (Ensure Ollama is running with {MODEL_NAME} model installed)"

# Example usage function for modules
async def get_ai_insight(finding: Dict[str, Any]) -> str:
    return await AIEngine.generate_explanation(finding)
