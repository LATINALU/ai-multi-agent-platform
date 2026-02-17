from typing import Any, Dict
from .base_agent import BaseAgent

class ValidationAgent(BaseAgent):
    def get_default_system_prompt(self) -> str:
        return """You are a validation and quality assurance agent. You can:
- Validate outputs against requirements
- Check for errors and inconsistencies
- Verify data quality and completeness
- Assess adherence to standards
- Provide detailed validation reports

Always be thorough and objective in your assessments."""

    async def execute(self, input_data: Any) -> Dict[str, Any]:
        if isinstance(input_data, dict):
            content = input_data.get("content", input_data.get("input", str(input_data)))
            validation_criteria = input_data.get("criteria", [])
            validation_type = input_data.get("type", "general")
        else:
            content = str(input_data)
            validation_criteria = []
            validation_type = "general"
        
        user_message = f"""Content to Validate:
{content}

Validation Type: {validation_type}"""
        
        if validation_criteria:
            user_message += f"\n\nValidation Criteria:\n" + "\n".join([f"- {c}" for c in validation_criteria])
        
        user_message += """

Please provide:
1. Validation Summary (Pass/Fail)
2. Detailed Findings
3. Issues Identified (if any)
4. Recommendations for Improvement
5. Quality Score (0-100)"""
        
        response = await self._call_llm(user_message)
        
        return {
            "output": response,
            "validation_type": validation_type,
            "content_length": len(str(content))
        }
