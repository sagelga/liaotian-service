import { Context } from 'hono'
import { config } from '../config'
import type { ConversationScript, ConversationLine } from '../../../shared/types'

interface ClaudeMessage {
  role: 'user' | 'assistant'
  content: string
}

interface ClaudeResponse {
  content: string
}

export async function generateConversationScript(
  scenarioPrompt: string
): Promise<ConversationScript> {
  const systemPrompt = `You are a Chinese language learning assistant. Generate a natural conversation dialogue based on the scenario provided.

Requirements:
- Generate 8-12 lines of dialogue
- Speaker A is female, Speaker B is male
- Each line should be a complete sentence in Simplified Chinese
- The conversation should naturally flow based on the scenario
- Format your response as a JSON object with a "lines" array

Example format:
{
  "lines": [
    { "speaker": "A", "text": "你好，我叫李明。" },
    { "speaker": "B", "text": "你好，李明。很高兴认识你。" }
  ]
}

Only output the JSON, no other text.`

  const userMessage = `Scenario: ${scenarioPrompt}`

  const messages: ClaudeMessage[] = [
    { role: 'user', content: systemPrompt },
    { role: 'user', content: userMessage }
  ]

  const response = await callClaude(messages)

  const parsed = JSON.parse(response)
  return {
    lines: parsed.lines as ConversationLine[]
  }
}

async function callClaude(messages: ClaudeMessage[]): Promise<string> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': config.claudeApiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: messages.filter(m => m.role === 'user')
    })
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Claude API error: ${response.status} - ${error}`)
  }

  const data: ClaudeResponse = await response.json()
  return data.content
}

export async function gradeSummary(
  conversationScript: ConversationScript,
  referenceSummary: string,
  userSummary: string
): Promise<{ score: number; feedback: string }> {
  const systemPrompt = `You are a Chinese language learning assessment assistant. Grade the user's summary based on how well it covers the key points from the conversation.

Grading criteria:
- Excellent (40 XP): Covers all major points accurately with good detail
- Good (30 XP): Covers most major points, minor omissions
- Acceptable (20 XP): Covers some points, several omissions
- Poor (0 XP): Very incomplete or inaccurate

Provide your response as JSON with fields:
- "rating": "Excellent" | "Good" | "Acceptable" | "Poor"
- "feedback": A brief 1-2 sentence feedback in English

Only output the JSON.`

  const conversationText = conversationScript.lines
    .map(l => `Speaker ${l.speaker}: ${l.text}`)
    .join('\n')

  const userMessage = `Conversation:\n${conversationText}\n\nReference outline (what a good summary should cover):\n${referenceSummary}\n\nUser's summary:\n${userSummary}`

  const messages: ClaudeMessage[] = [
    { role: 'user', content: systemPrompt },
    { role: 'user', content: userMessage }
  ]

  const response = await callClaude(messages)

  const parsed = JSON.parse(response)

  const scoreMap: Record<string, number> = {
    'Excellent': 40,
    'Good': 30,
    'Acceptable': 20,
    'Poor': 0
  }

  return {
    score: scoreMap[parsed.rating] ?? 0,
    feedback: parsed.feedback ?? ''
  }
}