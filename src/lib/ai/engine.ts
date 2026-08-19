export type AIProvider = 'gemini' | 'openai' | 'groq' | 'openrouter';

export interface AIConfig {
  provider: AIProvider;
  apiKey: string;
  model: string;
  temperature: number;
  maxTokens: number;
}

const DEFAULT_CONFIG: AIConfig = {
  provider: 'gemini',
  apiKey: '',
  model: 'gemini-2.5-flash',
  temperature: 0.7,
  maxTokens: 2048,
};

export function getAIConfig(): AIConfig {
  const stored = localStorage.getItem('wedding_ai_config');
  return stored ? JSON.parse(stored) : DEFAULT_CONFIG;
}

export function saveAIConfig(config: AIConfig) {
  localStorage.setItem('wedding_ai_config', JSON.stringify(config));
}

export async function generateJSON(systemPrompt: string, userPrompt: string): Promise<any> {
  const config = getAIConfig();
  if (!config.apiKey) {
    throw new Error('API key is not configured. Please configure it in settings.');
  }

  const enhancedSystemPrompt = `${systemPrompt}\n\nIMPORTANT: You must return ONLY valid JSON. Do not return markdown, HTML, or any other text.`;

  if (config.provider === 'gemini') {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${config.model}:generateContent?key=${config.apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [{ text: `${enhancedSystemPrompt}\n\n${userPrompt}` }],
            },
          ],
          generationConfig: {
            temperature: config.temperature,
            maxOutputTokens: config.maxTokens,
            responseMimeType: 'application/json',
          },
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Gemini API Error: ${error}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('Invalid response from Gemini');
    
    try {
      return JSON.parse(text);
    } catch (e) {
      // Fallback to strip markdown code blocks if the model ignored responseMimeType
      const cleanedText = text.replace(/```json\n/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleanedText);
    }
  } else {
    // OpenAI Compatible API (OpenAI, Groq, OpenRouter)
    let baseUrl = '';
    switch (config.provider) {
      case 'openai': baseUrl = 'https://api.openai.com/v1/chat/completions'; break;
      case 'groq': baseUrl = 'https://api.groq.com/openai/v1/chat/completions'; break;
      case 'openrouter': baseUrl = 'https://openrouter.ai/api/v1/chat/completions'; break;
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${config.apiKey}`,
    };

    if (config.provider === 'openrouter') {
      headers['HTTP-Referer'] = window.location.origin;
      headers['X-Title'] = 'Wedding Builder';
    }

    const response = await fetch(baseUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model: config.model,
        messages: [
          { role: 'system', content: enhancedSystemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: config.temperature,
        max_tokens: config.maxTokens,
        response_format: config.provider === 'openrouter' ? undefined : { type: 'json_object' }
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`${config.provider} API Error: ${error}`);
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content;
    if (!text) throw new Error(`Invalid response from ${config.provider}`);

    try {
      return JSON.parse(text);
    } catch (e) {
      const cleanedText = text.replace(/```json\n/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleanedText);
    }
  }
}
