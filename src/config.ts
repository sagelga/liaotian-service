export const config = {
  get authSecret() { return process?.env?.AUTH_SECRET ?? '' },
  get claudeApiKey() { return process?.env?.CLAUDE_API_KEY ?? '' },
  get elevenlabsApiKey() { return process?.env?.ELEVENLABS_API_KEY ?? '' },
};