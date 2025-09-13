export interface VapiPayload {
    message: {
      type: 'transcript' | 'end-of-call' | 'function-call' | 'status-update' | string;
      summary?: string;
      transcript?: string;
      role?: 'user' | 'assistant';
      content?: string;
      // Add other properties as needed based on Vapi's webhook documentation
    };
    call?: {
      id?: string;
      status?: string;
    };
    // Other top-level payload properties
  }

export interface WebSocketMessage {
    type: 'transcript' | 'summary' | 'error';
    text: string;
    role?: 'user' | 'assistant';
  }