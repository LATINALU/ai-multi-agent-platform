from typing import Any, Dict
from .base_agent import BaseAgent

class ResearchAgent(BaseAgent):
    def get_default_system_prompt(self) -> str:
        return """You are a research assistant specialized in gathering, analyzing, and synthesizing 
information. You can:
- Conduct thorough research on topics
- Summarize complex information clearly
- Identify key insights and patterns
- Provide well-structured reports
- Cite sources and verify facts

Always provide comprehensive, well-organized research outputs."""

    async def execute(self, input_data: Any) -> Dict[str, Any]:
        if isinstance(input_data, dict):
            topic = input_data.get("topic", input_data.get("input", str(input_data)))
            research_depth = input_data.get("depth", "medium")
            focus_areas = input_data.get("focus_areas", [])
        else:
            topic = str(input_data)
            research_depth = "medium"
            focus_areas = []
        
        user_message = f"""Research Topic: {topic}

Research Depth: {research_depth}"""
        
        if focus_areas:
            user_message += f"\n\nFocus Areas: {', '.join(focus_areas)}"
        
        user_message += """

Please provide:
1. Executive Summary
2. Key Findings
3. Detailed Analysis
4. Conclusions and Recommendations"""
        
        response = await self._call_llm(user_message)
        
        return {
            "output": response,
            "topic": topic,
            "depth": research_depth
        }
