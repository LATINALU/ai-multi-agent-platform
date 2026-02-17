from typing import Any, Dict
from .base_agent import BaseAgent
import json

class DataAnalysisAgent(BaseAgent):
    def get_default_system_prompt(self) -> str:
        return """You are a data analysis expert. You can:
- Analyze datasets and identify patterns
- Perform statistical analysis
- Generate insights and visualizations
- Create data summaries and reports
- Suggest data-driven recommendations

Always provide clear, actionable insights backed by data."""

    async def execute(self, input_data: Any) -> Dict[str, Any]:
        if isinstance(input_data, dict):
            data = input_data.get("data", input_data)
            analysis_type = input_data.get("analysis_type", "general")
            questions = input_data.get("questions", [])
        else:
            data = input_data
            analysis_type = "general"
            questions = []
        
        data_str = json.dumps(data, indent=2) if not isinstance(data, str) else data
        
        user_message = f"""Data to Analyze:
{data_str}

Analysis Type: {analysis_type}"""
        
        if questions:
            user_message += f"\n\nSpecific Questions:\n" + "\n".join([f"- {q}" for q in questions])
        
        user_message += """

Please provide:
1. Data Overview
2. Key Statistics
3. Patterns and Trends
4. Insights and Findings
5. Recommendations"""
        
        response = await self._call_llm(user_message)
        
        return {
            "output": response,
            "analysis_type": analysis_type,
            "data_summary": f"Analyzed {len(str(data))} characters of data"
        }
