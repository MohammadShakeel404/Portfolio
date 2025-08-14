export interface ChatResponse {
  response: string;
  confidence: number;
}

export async function sendChatMessage(message: string): Promise<ChatResponse> {
  try {
    const response = await fetch('/api/ai-chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('AI service error:', error);
    throw new Error('Failed to get AI response');
  }
}
