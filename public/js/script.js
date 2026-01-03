const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
const socket = io();

// DOM elements
const talkBtn = document.querySelector('#talk-btn');
const messagesDiv = document.querySelector('#messages');

recognition.lang = 'en-US';
recognition.interimResults = false;

talkBtn.addEventListener('click', () => {
  recognition.start();
  talkBtn.classList.add('listening');
});

recognition.addEventListener('result', (e) => {
  let last = e.results.length - 1;
  let text = e.results[last][0].transcript;

  // Show user message
  addMessage(text, 'user');

  // Send to server
  socket.emit('chat message', text);
});

recognition.addEventListener('end', () => {
  talkBtn.classList.remove('listening');
});

socket.on('bot reply', function (replyText) {
  // Show bot message
  addMessage(replyText, 'bot');
  synthVoice(replyText);
});

function synthVoice(text) {
  const synth = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance();
  utterance.text = text;
  synth.speak(utterance);
}

function addMessage(text, sender) {
  const div = document.createElement('div');
  div.classList.add('message');
  div.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
  div.textContent = text;
  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}