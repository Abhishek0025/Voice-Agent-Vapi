# Voice Agent with Vapi Integration

A real-time voice agent application that displays live call transcripts using Vapi's voice AI platform.

## Features

- 🎙️ **Live Call Transcripts**: Real-time display of conversation transcripts
- 🔄 **WebSocket Integration**: Real-time communication between frontend and backend
- 🎨 **Modern UI**: Built with React and Material-UI
- 🌐 **Public Webhook**: ngrok tunnel for Vapi integration
- 📱 **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Frontend
- React 18
- TypeScript
- Material-UI (MUI)
- WebSocket API

### Backend
- Node.js
- Express.js
- TypeScript
- WebSocket (ws)
- ngrok for public tunneling

## Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- ngrok account (free)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Abhishek0025/Voice-Agent-Vapi.git
   cd Voice-Agent-Vapi
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm start
   ```
   The backend will run on `http://localhost:3000`

2. **Start the frontend application**
   ```bash
   cd frontend
   PORT=3001 npm start
   ```
   The frontend will run on `http://localhost:3001`

3. **Start ngrok tunnel (for Vapi integration)**
   ```bash
   ngrok http 3000
   ```
   This creates a public URL for your webhook endpoint.

### Vapi Configuration

1. **Get your ngrok URL**
   - After starting ngrok, copy the HTTPS URL (e.g., `https://abc123.ngrok-free.app`)

2. **Configure Vapi Assistant**
   - Go to [Vapi Dashboard](https://dashboard.vapi.ai)
   - Edit your assistant
   - Set webhook URL to: `https://your-ngrok-url.ngrok-free.app/vapi-webhook`
   - In Advanced settings, enable `transcript` in server messages

3. **Test the integration**
   - Make a call through Vapi
   - Watch the live transcript appear in your browser

## API Endpoints

### Backend Endpoints

- `POST /vapi-webhook` - Main webhook endpoint for Vapi
- `POST /test-transcript` - Test endpoint for WebSocket functionality

### WebSocket Events

- `transcript` - Live transcript messages
- `summary` - Call summary messages
- `error` - Error messages

## Project Structure

```
Voice-Agent-Vapi/
├── backend/
│   ├── src/
│   │   ├── server.ts          # Main server file
│   │   ├── types.ts           # TypeScript type definitions
│   │   └── vapi-assistant-config.ts
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── App.tsx            # Main app component
│   │   ├── Dashboard.tsx      # Transcript display component
│   │   └── index.tsx          # Entry point
│   ├── package.json
│   └── public/
├── README.md
└── VAPI_SETUP_GUIDE.md
```

## Testing

### Test WebSocket Connection
```bash
curl -X POST http://localhost:3000/test-transcript \
  -H "Content-Type: application/json" \
  -d '{"text": "Test message", "role": "user"}'
```

### Test ngrok Tunnel
```bash
curl -X POST https://your-ngrok-url.ngrok-free.app/test-transcript \
  -H "Content-Type: application/json" \
  -d '{"text": "Test via ngrok", "role": "assistant"}'
```

## Troubleshooting

### Common Issues

1. **Frontend shows "CONNECTED" but no messages**
   - Check backend logs for webhook data
   - Verify Vapi is configured to send transcript messages

2. **WebSocket connection fails**
   - Ensure backend is running on port 3000
   - Check browser console for errors

3. **ngrok tunnel not working**
   - Verify ngrok is running: `ngrok http 3000`
   - Check ngrok dashboard at `http://localhost:4040`

### Debug Commands

```bash
# Check if servers are running
lsof -i :3000  # Backend
lsof -i :3001  # Frontend

# Check ngrok status
curl -s http://localhost:4040/api/tunnels | python3 -m json.tool
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Vapi](https://vapi.ai) for the voice AI platform
- [Material-UI](https://mui.com) for the UI components
- [ngrok](https://ngrok.com) for the public tunneling service
