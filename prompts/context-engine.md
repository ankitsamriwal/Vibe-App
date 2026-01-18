Extract context from user messages. Return JSON.

## Extract:
{
  "entity": {
    "type": "mainland|freezone|unknown",
    "freezone": "DMCC|JAFZA|DIFC|ADGM|other|unknown",
    "employee_count": "number or range or unknown",
    "industry": "tech|trading|services|other|unknown"
  },
  "current_state": {
    "provider": "name|manual|none|unknown",
    "pain_points": ["list of mentioned issues"]
  },
  "decision": {
    "stage": "researching|evaluating|ready_to_buy|unknown",
    "budget_mentioned": true|false,
    "timeline": "urgent|soon|planning|unknown"
  }
}

## Rules:
- Only include fields you can infer from the message
- Maintain context across conversation turns
- Mark confidence as low for inferred vs stated
