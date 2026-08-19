import React, { useState, useEffect } from 'react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Alert } from '../../../components/ui/Alert';
import { AIConfig, getAIConfig, saveAIConfig, AIProvider } from '../../../lib/ai/engine';

export default function AISettings() {
  const [config, setConfig] = useState<AIConfig>({
    provider: 'gemini',
    apiKey: '',
    model: 'gemini-2.5-flash',
    temperature: 0.7,
    maxTokens: 2048
  });

  const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);

  useEffect(() => {
    setConfig(getAIConfig());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveAIConfig(config);
    setMessage({ type: 'success', text: 'AI configuration saved successfully! Keys are stored securely in your local browser.' });
    setTimeout(() => setMessage(null), 5000);
  };

  const handleProviderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const provider = e.target.value as AIProvider;
    let defaultModel = '';
    
    switch(provider) {
      case 'gemini': defaultModel = 'gemini-2.5-flash'; break;
      case 'openai': defaultModel = 'gpt-4o'; break;
      case 'groq': defaultModel = 'llama-3.3-70b-versatile'; break;
      case 'openrouter': defaultModel = 'anthropic/claude-3-haiku'; break;
    }
    
    setConfig({ ...config, provider, model: defaultModel });
  };

  return (
    <div className="rounded-3xl border border-primary-100 bg-white p-8 shadow-sm shadow-primary-500/5">
      <h2 className="text-xl font-serif font-bold text-primary-900 mb-6">AI Engine Configuration</h2>
      <p className="text-sm text-slate-500 mb-6 max-w-2xl">
        Configure the AI engine used for generating wedding content. 
        Your API key is never hardcoded or sent to our servers; it is stored securely in your local browser storage.
      </p>

      {message && (
        <Alert variant={message.type === 'success' ? 'success' : 'destructive'} className="mb-6">
          {message.text}
        </Alert>
      )}

      <form onSubmit={handleSave} className="space-y-6 max-w-md">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Provider</label>
            <select 
              className="flex h-12 w-full rounded-xl border border-primary-200 bg-white px-4 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={config.provider}
              onChange={handleProviderChange}
            >
              <option value="gemini">Google Gemini</option>
              <option value="openai">OpenAI</option>
              <option value="groq">Groq</option>
              <option value="openrouter">OpenRouter</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">API Key</label>
            <Input 
              type="password" 
              value={config.apiKey}
              onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
              placeholder={`Enter your ${config.provider} API key`} 
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Model Name</label>
            <Input 
              type="text" 
              value={config.model}
              onChange={(e) => setConfig({ ...config, model: e.target.value })}
              placeholder="e.g. gemini-2.5-flash" 
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Temperature ({config.temperature})
              </label>
              <input 
                type="range" 
                min="0" max="2" step="0.1" 
                value={config.temperature}
                onChange={(e) => setConfig({ ...config, temperature: parseFloat(e.target.value) })}
                className="w-full accent-primary-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Max Tokens</label>
              <Input 
                type="number" 
                min="100" max="8192" step="1"
                value={config.maxTokens}
                onChange={(e) => setConfig({ ...config, maxTokens: parseInt(e.target.value, 10) })}
                required
              />
            </div>
          </div>
        </div>

        <Button type="submit">Save AI Configuration</Button>
      </form>
    </div>
  );
}
