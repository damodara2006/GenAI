# ChatBot Application

A simple React chatbot powered by OpenAI's GPT models.

## Features

- Real-time chat interface
- OpenAI GPT integration
- Message history
- Keyboard support (Enter to send)

## Requirements

- Node.js (14+)
- OpenAI API key

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Add your OpenAI API key**
   
   Create a `.env` file:
   ```
   VITE_APP_OPEN_API_KEY=your_api_key_here
   ```

3. **Run the app**
   ```bash
   npm run dev
   ```

Open `http://localhost:5173` in your browser.


### Docker
I have also made this chatbot as a docker container

**Build docker contaier**
 ```
 docker build -t chatbot-genai .
 ```

**Run docker container**
```
  docker run -it -p 5173:5173 chatbot-genai
``` 

## Usage

1. Type your message in the input field
2. Press Enter or click Send
3. View the AI response
4. Continue chatting!

## Common Issues

- **API key not working**: Check your OpenAI API key and account credits
- **App won't start**: Make sure you've installed dependencies with `npm install`
- **No response from bot**: Verify your `.env` file has the correct API key

## Tech Stack

React, Vite, OpenAI API
