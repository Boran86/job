document.addEventListener('DOMContentLoaded', () => {
  const resumeInput = document.getElementById('resume-input');
  const jobDescriptionInput = document.getElementById('job-description-input');
  const startChatButton = document.getElementById('start-chat-button');
  const initialSetupSection = document.getElementById('initial-setup');
  const chatInterfaceSection = document.getElementById('chat-interface');
  const chatDisplay = document.getElementById('chat-display');
  const userInput = document.getElementById('user-input');
  const sendButton = document.getElementById('send-button');
  const loadingIndicator = document.getElementById('loading-indicator');
  const newChatButton = document.getElementById('new-chat-button');

  const API_ENDPOINT = 'https://BoranC-n8n-free.hf.space/webhook/d05757c2-2919-43f6-86f1-74b92334da60';

  let conversationHistory = [];
  let resumeText = '';
  let jobDescriptionText = '';

  function addMessageToChat(message, sender) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('chat-message');
    messageElement.classList.add(sender === 'user' ? 'user-message' : 'ai-message');
    messageElement.textContent = message;
    chatDisplay.appendChild(messageElement);
    chatDisplay.scrollTop = chatDisplay.scrollHeight; // Auto-scroll to bottom
  }

  function showLoading(show) {
    if (show) {
      loadingIndicator.classList.remove('hidden');
    } else {
      loadingIndicator.classList.add('hidden');
    }
  }

  async function sendMessageToAI(message) {
    addMessageToChat(message, 'user');
    userInput.value = '';
    sendButton.disabled = true;
    userInput.disabled = true;
    showLoading(true); // Show loading indicator

    conversationHistory.push({ role: 'user', content: message });

    try {
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resume: resumeText,
          job_description: jobDescriptionText,
          conversation_history: conversationHistory,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const aiResponse = data.output || 'Sorry, I could not get a response from the AI.';
      addMessageToChat(aiResponse, 'ai');
      conversationHistory.push({ role: 'assistant', content: aiResponse });

    } catch (error) {
      console.error('Error sending message to AI:', error);
      addMessageToChat('Error: Could not connect to the AI. Please try again.', 'ai');
    } finally {
      sendButton.disabled = false;
      userInput.disabled = false;
      userInput.focus();
      showLoading(false); // Hide loading indicator
    }
  }

  function resetChat() {
    conversationHistory = [];
    resumeText = '';
    jobDescriptionText = '';
    resumeInput.value = '';
    jobDescriptionInput.value = '';
    chatDisplay.innerHTML = ''; // Clear chat messages
    initialSetupSection.classList.remove('hidden');
    chatInterfaceSection.classList.add('hidden');
    userInput.value = '';
    sendButton.disabled = false;
    userInput.disabled = false;
    showLoading(false);
  }

  startChatButton.addEventListener('click', () => {
    resumeText = resumeInput.value.trim();
    jobDescriptionText = jobDescriptionInput.value.trim();

    if (!resumeText || !jobDescriptionText) {
      alert('Please provide both your resume and the job description to start.');
      return;
    }

    initialSetupSection.classList.add('hidden');
    chatInterfaceSection.classList.remove('hidden');

    // Initial message from AI
    addMessageToChat('Hello! I have your resume and the job description. How can I help you prepare for your interview today?', 'ai');
  });

  sendButton.addEventListener('click', () => {
    const message = userInput.value.trim();
    if (message) {
      sendMessageToAI(message);
    }
  });

  userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendButton.click();
    }
  });

  newChatButton.addEventListener('click', resetChat);
});