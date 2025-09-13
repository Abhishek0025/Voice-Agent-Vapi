import express from 'express';
import WebSocket from 'ws';
import http from 'http';
import { VapiPayload, WebSocketMessage } from './types'; // Custom type definitions
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(express.json());

// Store connected clients
const clients = new Set<WebSocket>();

// Function to broadcast message to all connected clients
const broadcastToClients = (message: WebSocketMessage) => {
  const messageStr = JSON.stringify(message);
  clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(messageStr);
    }
  });
};

// Test endpoint to simulate Vapi webhook calls
app.post('/test-transcript', (req, res) => {
  const { text, role = 'user' } = req.body;
  
  if (!text) {
    return res.status(400).json({ error: 'Text is required' });
  }
  
  const transcriptMessage: WebSocketMessage = {
    type: 'transcript',
    text: text,
    role: role
  };
  
  broadcastToClients(transcriptMessage);
  console.log('Test transcript sent:', text);
  
  res.status(200).json({ message: 'Transcript sent to clients' });
});

// Main webhook endpoint for Vapi
app.post('/vapi-webhook', (req, res) => {
  console.log('=== VAPI WEBHOOK RECEIVED ===');
  console.log('Full payload:', JSON.stringify(req.body, null, 2));
  console.log('Headers:', req.headers);
  
  const payload: VapiPayload = req.body;
  
  // Log the message type and structure
  console.log('Message type:', payload.message?.type);
  console.log('Message content:', payload.message);
  
  // Handle different message types from Vapi
  if (payload.message?.type === 'transcript') {
    console.log('Processing transcript message...');
    const transcriptMessage: WebSocketMessage = {
      type: 'transcript',
      text: payload.message.transcript || '',
      role: payload.message.role || 'assistant'
    };
    broadcastToClients(transcriptMessage);
    console.log('Broadcasted transcript to', clients.size, 'clients:', payload.message.transcript);
  } else if (payload.message?.type === 'end-of-call') {
    console.log('Call ended. Conversation Summary:', payload.message.summary);
    
    if (payload.message.summary) {
      const summaryMessage: WebSocketMessage = {
        type: 'summary',
        text: payload.message.summary
      };
      broadcastToClients(summaryMessage);
      console.log('Broadcasted summary to', clients.size, 'clients');
    }
  } else if (payload.message?.type === 'function-call') {
    console.log('Function call received:', payload.message);
  } else if (payload.message?.type === 'status-update') {
    console.log('Status update received:', payload.message);
  } else {
    console.log('Unknown message type:', payload.message?.type);
    console.log('Full message:', payload.message);
  }
  
  // Acknowledge receipt to Vapi
  res.status(200).json({
    message: 'Received',
  });
  console.log('=== WEBHOOK RESPONSE SENT ===\n');
});

wss.on('connection', (ws: WebSocket) => {
  console.log('Frontend client connected');
  clients.add(ws);
  
  // Send welcome message
  ws.send(JSON.stringify({
    type: 'transcript',
    text: 'Connected to live transcript feed...',
    role: 'system'
  }));
  
  ws.on('close', () => {
    console.log('Frontend client disconnected');
    clients.delete(ws);
  });
  
  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
    clients.delete(ws);
  });
});

// Start the server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});