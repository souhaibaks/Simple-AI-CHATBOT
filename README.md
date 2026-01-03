# Voice-Actived Chatbot

A real-time voice chatbot built with **Node.js**, **Socket.io**, and **Dialogflow V2**.

## Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Configuration**:
    *   Place your **Dialogflow Service Account Key** in this folder as `dialogflow-key.json`.
    *   Create a `.env` file (see `.env.example`) and set:
        ```env
        GOOGLE_APPLICATION_CREDENTIALS=./dialogflow-key.json
        DIALOGFLOW_PROJECT_ID=your-project-id
        ```

3.  **Run**:
    ```bash
    node index.js
    ```
    Open `http://localhost:5001`.

## Features
*   **Voice Interface**: Click to talk.
*   **Real-time**: Instantaneous communication via WebSockets.
*   **Smart AI**: Powered by Google Cloud Dialogflow ES.
