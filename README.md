# 🤖 Offline AI Assistant for Smart Classrooms

An AI-powered learning assistant built for classrooms with limited or no internet connectivity. It helps students ask subject-related questions and receive curriculum-based answers using a locally hosted Large Language Model (LLM) and Retrieval-Augmented Generation (RAG).

Developed during the **FORGE-X 24-Hour National Level Hackathon 2026**.

---

## ✨ Features

- **Offline question answering:** Ask subject-related questions without depending on cloud-based AI services.
- **Retrieval-Augmented Generation (RAG):** Retrieve relevant textbook content to ground AI responses.
- **PDF textbook ingestion:** Upload and process NCERT PDF textbooks.
- **Semantic search:** Find relevant textbook passages using vector embeddings.
- **Student chat interface:** A focused interface for asking questions and exploring answers.
- **Teacher/Admin dashboard:** Manage learning content.
- **Local AI inference:** Generate responses using Ollama and the Phi-3 model.
- **Multi-subject learning:** Supports content for Science, Mathematics, English, and Social Science.

> **Privacy and connectivity:** The project is designed for local processing without a cloud AI dependency. Actual offline operation depends on having the required model, dependencies, and learning materials downloaded and available on the machine.

---

## 🏗️ How It Works

1. A teacher or administrator uploads NCERT PDF textbooks.
2. The backend extracts the text and divides it into smaller chunks.
3. Text chunks are converted into embeddings and stored in ChromaDB.
4. A student submits a question through the frontend.
5. The backend retrieves relevant chunks from the vector database.
6. The retrieved context is passed to the locally hosted Phi-3 model through Ollama.
7. The generated answer is returned to the student interface.

```mermaid
flowchart TD
    A[Teacher uploads NCERT PDFs] --> B[PDF processing and chunking]
    B --> C[Generate embeddings]
    C --> D[(ChromaDB vector store)]
    E[Student asks a question] --> F[Backend receives question]
    F --> G[Retrieve relevant chunks]
    D --> G
    G --> H[Ollama with Phi-3]
    H --> I[Generated answer]
    I --> J[Student chat interface]
```

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| Backend | Python, FastAPI |
| Local LLM | Ollama, Phi-3 |
| Vector database | ChromaDB |
| Embeddings | Sentence Transformers |
| Application database | SQLite |
| AI approach | Retrieval-Augmented Generation (RAG) |

---

## 📁 Project Structure

The repository is organized around the following main directories and files:

```text
Offline-AI-Assistant/
├── frontend/          # React + TypeScript + Vite application
├── backend/           # FastAPI backend
├── data/              # Learning data
├── chroma_db/         # ChromaDB vector database storage
├── uploads/           # Uploaded documents
├── requirements.txt   # Python dependencies
└── README.md
```

The exact contents of these directories may vary as the project develops.

---

## ⚙️ Getting Started

### Prerequisites

Install the following before running the project:

- Python
- Node.js and npm
- [Ollama](https://ollama.com/)
- Git

You will also need the Phi-3 model downloaded through Ollama.

### 1. Clone the repository

```bash
git clone https://github.com/prajwal12smp-cpu/Offline-AI-Assistant.git
cd Offline-AI-Assistant
```

### 2. Set up the Python dependencies

From the project root, install the dependencies:

```bash
pip install -r requirements.txt
```

If you use a virtual environment, activate it before installing the dependencies.

### 3. Download the local language model

Install Ollama, then run:

```bash
ollama pull phi3
```

Make sure Ollama is running before starting the application.

### 4. Set up the frontend

Open a terminal in the frontend directory:

```bash
cd frontend
npm install
```

### 5. Start the backend

Open a terminal in the directory containing the FastAPI application entry point (`main.py`), then run:

```bash
uvicorn main:app --reload
```

If your backend entry point is located in a different directory or uses a different module name, adjust the command to match that location.

### 6. Start the frontend

In the frontend terminal:

```bash
npm run dev
```

Vite will print the local development URL in the terminal. Open that URL in your browser.

> **Tip:** Run the backend and frontend in separate terminals. Keep Ollama running while using the AI features.

---

## 🖼️ Screenshots

Add application screenshots here as the interface is finalized.

Suggested screenshots:

- Login page

<img width="959" height="535" alt="3" src="https://github.com/user-attachments/assets/4a24e358-218c-4cc7-8416-93c7d35d9e80" />


- Student dashboard

<img width="958" height="535" alt="4" src="https://github.com/user-attachments/assets/538c183a-3d67-4b76-beda-9f820121a89c" />

- Teacher/Admin dashboard

  
- Student chat interface

<img width="959" height="535" alt="5" src="https://github.com/user-attachments/assets/03551826-6a98-445e-ad76-0812eca4178e" />


- PDF upload and processing

<img width="959" height="534" alt="6" src="https://github.com/user-attachments/assets/3e7b4ea0-16a0-45a7-93ba-c58fc28b36a6" />

- AI-generated answer with retrieved context


---

## 🎯 Use Cases

- Rural schools with limited internet connectivity
- Smart classrooms
- Educational institutions
- Digital learning laboratories
- AI-assisted teaching and self-learning

---

## 🛣️ Future Improvements

Potential areas for further development include:

- Voice-based interaction
- Multi-language support
- Attendance management
- Automatic quiz generation
- Student performance analytics
- Offline speech recognition
- Mobile application

---

## 👥 Team

- **Sadvika Y**
- **Praneeth M**
- **P Vaibhav**
- **Prajwal Shivashimpar**

---

## 🤝 Contributing

Contributions, suggestions, and bug reports are welcome. If you would like to contribute, consider opening an issue to discuss the proposed change before submitting a pull request.

---

## ⭐ Support

If you find this project useful, consider giving the repository a star on GitHub.

[**Offline AI Assistant for Smart Classrooms**](https://github.com/prajwal12smp-cpu/Offline-AI-Assistant)

---

## 📜 License

This project is licensed under the MIT License. See the `LICENSE` file for details.
