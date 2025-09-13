"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const ws_1 = __importDefault(require("ws"));
const http_1 = __importDefault(require("http"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const server = http_1.default.createServer(app);
const wss = new ws_1.default.Server({ server });
app.use(express_1.default.json());
// Store connected clients
const clients = new Set();
// Function to broadcast message to all connected clients
const broadcastToClients = (message) => {
    const messageStr = JSON.stringify(message);
    clients.forEach(client => {
        if (client.readyState === ws_1.default.OPEN) {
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
    const transcriptMessage = {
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
    var _a, _b, _c, _d, _e, _f;
    console.log('=== VAPI WEBHOOK RECEIVED ===');
    console.log('Full payload:', JSON.stringify(req.body, null, 2));
    console.log('Headers:', req.headers);
    const payload = req.body;
    // Log the message type and structure
    console.log('Message type:', (_a = payload.message) === null || _a === void 0 ? void 0 : _a.type);
    console.log('Message content:', payload.message);
    // Handle different message types from Vapi
    if (((_b = payload.message) === null || _b === void 0 ? void 0 : _b.type) === 'transcript') {
        console.log('Processing transcript message...');
        const transcriptMessage = {
            type: 'transcript',
            text: payload.message.transcript || '',
            role: payload.message.role || 'assistant'
        };
        broadcastToClients(transcriptMessage);
        console.log('Broadcasted transcript to', clients.size, 'clients:', payload.message.transcript);
    }
    else if (((_c = payload.message) === null || _c === void 0 ? void 0 : _c.type) === 'end-of-call') {
        console.log('Call ended. Conversation Summary:', payload.message.summary);
        if (payload.message.summary) {
            const summaryMessage = {
                type: 'summary',
                text: payload.message.summary
            };
            broadcastToClients(summaryMessage);
            console.log('Broadcasted summary to', clients.size, 'clients');
        }
    }
    else if (((_d = payload.message) === null || _d === void 0 ? void 0 : _d.type) === 'function-call') {
        console.log('Function call received:', payload.message);
    }
    else if (((_e = payload.message) === null || _e === void 0 ? void 0 : _e.type) === 'status-update') {
        console.log('Status update received:', payload.message);
    }
    else {
        console.log('Unknown message type:', (_f = payload.message) === null || _f === void 0 ? void 0 : _f.type);
        console.log('Full message:', payload.message);
    }
    // Acknowledge receipt to Vapi
    res.status(200).json({
        message: 'Received',
    });
    console.log('=== WEBHOOK RESPONSE SENT ===\n');
});
wss.on('connection', (ws) => {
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
