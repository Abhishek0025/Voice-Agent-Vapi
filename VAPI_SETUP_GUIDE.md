# Vapi Live Transcript Setup Guide

## The Problem
Your backend is correctly set up to receive and forward transcript data, but Vapi needs to be configured to send live transcript messages to your webhook.

## Step 1: Configure Vapi Assistant Settings

### 1.1 Access Vapi Dashboard
1. Log in to your [Vapi Dashboard](https://dashboard.vapi.ai)
2. Navigate to your assistant configuration

### 1.2 Enable Server Messages
1. Go to the **Advanced** tab in your assistant settings
2. Find the **"Server Messages"** section
3. **CRITICAL**: Ensure `transcript` is included in the list of server messages
4. The configuration should look like this:
   ```json
   {
     "serverMessages": ["transcript", "end-of-call", "function-call"]
   }
   ```

### 1.3 Set Webhook URL
1. In the **Webhooks** section, set your webhook URL to:
   ```
   https://your-domain.com/vapi-webhook
   ```
   Or for local testing with ngrok:
   ```
   https://your-ngrok-url.ngrok.io/vapi-webhook
   ```

## Step 2: Test Your Setup

### 2.1 Start Your Backend
```bash
cd backend
npm start
```

### 2.2 Start Your Frontend
```bash
cd frontend
npm start
```

### 2.3 Test WebSocket Connection
```bash
curl -X POST http://localhost:3000/test-transcript \
  -H "Content-Type: application/json" \
  -d '{"text": "Test message from user", "role": "user"}'
```

### 2.4 Monitor Backend Logs
Watch your backend console for detailed logging when Vapi sends webhook data.

## Step 3: Common Issues & Solutions

### Issue 1: No Transcript Messages Received
**Solution**: Check Vapi assistant configuration
- Ensure `transcript` is in the `serverMessages` array
- Verify webhook URL is correct and accessible

### Issue 2: Webhook Returns 404
**Solution**: Check your webhook URL
- Make sure it points to `/vapi-webhook` endpoint
- Ensure your server is running and accessible

### Issue 3: WebSocket Connection Fails
**Solution**: Check frontend connection
- Ensure backend is running on port 3000
- Check browser console for WebSocket errors

## Step 4: Debugging Steps

### 4.1 Check What Vapi is Sending
The enhanced logging will show you exactly what Vapi sends:
```bash
# Watch backend logs
tail -f backend/logs/server.log
```

### 4.2 Test with ngrok (for local development)
```bash
# Install ngrok
npm install -g ngrok

# Expose your local server
ngrok http 3000

# Use the ngrok URL in Vapi webhook settings
```

### 4.3 Verify WebSocket Connection
1. Open browser developer tools
2. Check the Network tab for WebSocket connection
3. Look for connection status in the frontend UI

## Step 5: Expected Behavior

### When Working Correctly:
1. Frontend shows "CONNECTED" status
2. Backend logs show webhook data from Vapi
3. Transcript messages appear in real-time
4. Messages are labeled with User/Assistant roles

### Sample Vapi Webhook Payload:
```json
{
  "message": {
    "type": "transcript",
    "transcript": "Hello, how can I help you today?",
    "role": "assistant"
  },
  "call": {
    "id": "call_123",
    "status": "in-progress"
  }
}
```

## Step 6: Troubleshooting Commands

### Test Webhook Endpoint:
```bash
curl -X POST http://localhost:3000/vapi-webhook \
  -H "Content-Type: application/json" \
  -d '{
    "message": {
      "type": "transcript",
      "transcript": "Test transcript message",
      "role": "assistant"
    }
  }'
```

### Test WebSocket Broadcasting:
```bash
curl -X POST http://localhost:3000/test-transcript \
  -H "Content-Type: application/json" \
  -d '{"text": "Test message", "role": "user"}'
```

## Next Steps
1. Configure Vapi assistant with transcript server messages
2. Test the webhook endpoint
3. Make a test call through Vapi
4. Monitor backend logs for incoming data
5. Verify transcript appears in frontend

If you're still not seeing transcripts after following these steps, check the backend logs to see what data Vapi is actually sending to your webhook.
