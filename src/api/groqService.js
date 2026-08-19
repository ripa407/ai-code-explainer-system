import axios from 'axios'

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const DEFAULT_MODEL = 'openai/gpt-oss-120b'

export const getGroqApiKey = () => {
  return import.meta.env.VITE_GROQ_API_KEY
}

/**
 * Analyzes code using Groq AI and returns structured breakdown
 */
export async function analyzeCodeWithGroq(code, language = 'javascript') {
  const apiKey = getGroqApiKey()
  if (!apiKey) {
    throw new Error('Missing VITE_GROQ_API_KEY in .env file. Please add your key.')
  }

  const systemPrompt = You are LogicLens AI, an expert code analysis engine.
Analyze the provided code and return a JSON object with this exact structure:
{
  summary: A concise 2-3 sentence overview explaining what this code does and its primary purpose.,
  structuralFlow: [
    {
      title: Short title of step 1,
      body: Clear description of what happens in this step.,
      code: key_function_or_variable_name
    },
    {
      title: Short title of step 2,
      body: Clear description of what happens in this step.,
      code: key_function_or_variable_name
    }
  ],
  deepDive: A comprehensive architectural explanation covering inputs, outputs, side effects, and async patterns.,
  optimization: Detailed evaluation of Time Complexity, Space Complexity, and performance recommendations.
}

  const userPrompt = Language: \n\nCode to analyze:\n\\\${language}\n\n\\\`

  try {
    const response = await axios.post(
      GROQ_API_URL,
      {
        model: DEFAULT_MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        response_format: { type: 'json_object' },
        temperature: 0.2
      },
      {
        headers: {
          Authorization: Bearer ,
          'Content-Type': 'application/json'
        }
      }
    )

    return JSON.parse(response.data.choices[0].message.content)
  } catch (error) {
    console.error('Groq AI Analysis Error:', error)
    if (error.response?.data?.error?.message) {
      throw new Error(error.response.data.error.message)
    }
    throw new Error(error.message || 'Failed to analyze code with AI.')
  }
}

/**
 * Answers interactive follow-up questions about the code
 */
export async function askFollowUpWithGroq(code, language = 'javascript', question = '', chatHistory = []) {
  const apiKey = getGroqApiKey()
  if (!apiKey) {
    throw new Error('Missing VITE_GROQ_API_KEY in .env file.')
  }

  const messages = [
    {
      role: 'system',
      content: You are LogicLens AI Assistant. The user is asking questions about the following  code:\n\n\\\${language}\n\n\\\\n\nProvide helpful, accurate, concise answers focusing directly on the user's question.
    },
    ...chatHistory.map((m) => ({
      role: m.sender === 'user' ? 'user' : 'assistant',
      content: m.text
    })),
    {
      role: 'user',
      content: question
    }
  ]

  try {
    const response = await axios.post(
      GROQ_API_URL,
      {
        model: DEFAULT_MODEL,
        messages,
        temperature: 0.4
      },
      {
        headers: {
          Authorization: Bearer ,
          'Content-Type': 'application/json'
        }
      }
    )

    return response.data.choices[0].message.content
  } catch (error) {
    console.error('Groq Follow-up Error:', error)
    if (error.response?.data?.error?.message) {
      throw new Error(error.response.data.error.message)
    }
    throw new Error(error.message || 'Failed to answer question.')
  }
}