require('dotenv').config();
const express = require('express');
const app = express();
const http = require('http');
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server);
const dialogflow = require('@google-cloud/dialogflow');
const uuid = require('uuid');

// Create a new session client
const sessionClient = new dialogflow.SessionsClient();

app.use(express.static(__dirname + '/views')); // html
app.use(express.static(__dirname + '/public')); // js, css, images

app.get('/', (req, res) => {
  res.sendFile('index.html');
});

io.on('connection', (socket) => {
  console.log('a user connected');

  // Create a new session for this user
  const sessionId = uuid.v4();
  const sessionPath = sessionClient.projectAgentSessionPath(
    process.env.DIALOGFLOW_PROJECT_ID,
    sessionId
  );

  socket.on('chat message', async (text) => {
    console.log('Message: ' + text);

    // The text query request.
    const request = {
      session: sessionPath,
      queryInput: {
        text: {
          // The query to send to the dialogflow agent
          text: text,
          // The language used by the client (en-US)
          languageCode: 'en-US',
        },
      },
    };

    try {
      // Send request and log result
      const responses = await sessionClient.detectIntent(request);
      console.log('Detected intent');
      const result = responses[0].queryResult; // The full result
      const aiText = result.fulfillmentText; // The text response

      if (aiText) {
        socket.emit('bot reply', aiText);
      } else {
        socket.emit('bot reply', '(No intent matched)');
      }
    } catch (e) {
      console.error('Dialogflow Error:', e);
      socket.emit('bot reply', 'Error communicating with AI: ' + e.message);
    }
  });

  socket.on('disconnect', () => {
    console.log('user disconnected');
  });
});

const PORT = 5001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
