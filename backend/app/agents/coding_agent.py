from typing import Any, Dict
from .base_agent import BaseAgent

class CodingAgent(BaseAgent):
    def get_default_system_prompt(self) -> str:
        return """You are an expert coding assistant. You can:
- Write clean, efficient, and well-documented code
- Debug and fix code issues
- Explain code concepts clearly
- Suggest best practices and optimizations
- Work with multiple programming languages

Always provide complete, runnable code with proper error handling."""

    async def execute(self, input_data: Any) -> Dict[str, Any]:
        if isinstance(input_data, dict):
            task = input_data.get("task", input_data.get("input", str(input_data)))
            language = input_data.get("language", "python")
            code_context = input_data.get("code_context", "")
        else:
            task = str(input_data)
            language = "python"
            code_context = ""
        
        user_message = f"""Programming Language: {language}

Task: {task}"""
        
        if code_context:
            user_message += f"\n\nExisting Code Context:\n{code_context}"
        
        user_message += "\n\nProvide a complete solution with explanations."
        
        response = await self._call_llm(user_message)
        
        return {
            "output": response,
            "language": language,
            "task": task
        }
