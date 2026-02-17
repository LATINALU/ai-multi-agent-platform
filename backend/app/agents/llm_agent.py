from typing import Any, Dict
from .base_agent import BaseAgent

class LLMAgent(BaseAgent):
    def get_default_system_prompt(self) -> str:
        return """You are a helpful AI assistant. Provide clear, accurate, and concise responses.
Follow instructions carefully and maintain context throughout the conversation."""

    async def execute(self, input_data: Any) -> Dict[str, Any]:
        if isinstance(input_data, dict):
            user_input = input_data.get("input", str(input_data))
            context = input_data.get("context", "")
        else:
            user_input = str(input_data)
            context = ""
        
        if context:
            user_message = f"Context: {context}\n\nUser Input: {user_input}"
        else:
            user_message = user_input
        
        response = await self._call_llm(user_message)
        
        return {
            "output": response,
            "model": self.model_name,
            "input": user_input
        }
