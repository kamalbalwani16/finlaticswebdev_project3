# Project 3 - AI RAG Document Chatbot

A full-stack Retrieval-Augmented Generation (RAG) chatbot that allows users to upload PDF documents, process them into searchable chunks, retrieve relevant information using vector similarity search, and generate answers using an LLM.

## Live Demo

Vercel Deployment:
Add your final Vercel URL here.

GitHub Repository:
https://github.com/kamalbalwani16/finlaticswebdev_project3

## Project Overview

This project demonstrates an end-to-end RAG pipeline.

Users can upload a PDF document and ask questions about its contents. The application:

1. Extracts text from the uploaded PDF.
2. Splits the text into smaller chunks.
3. Generates local vector embeddings.
4. Stores embeddings in PostgreSQL with pgvector.
5. Performs vector similarity search.
6. Retrieves relevant document chunks.
7. Sends the retrieved context to an LLM.
8. Generates a grounded answer based on the uploaded document.

## RAG Architecture

PDF Upload
    |
PDF Text Extraction
    |
Text Chunking
    |
Local Embeddings
    |
Supabase PostgreSQL + pgvector
    |
Vector Similarity Search
    |
Relevant Document Chunks
    |
LLM
    |
Grounded Answer

## Tech Stack

### Frontend

- Next.js 14
- React
- JavaScript

### Backend

- Next.js API Routes
- Node.js

### Database

- Supabase PostgreSQL
- pgvector
- Prisma

### Embeddings

- @xenova/transformers
- Local 384-dimensional embeddings

### LLM Providers

The application supports three LLM providers:

- Gemini - cloud provider used for the deployed application
- Ollama - local provider using llama3.2:3b
- Claude - Anthropic API integration

The active provider is selected using:

LLM_PROVIDER=gemini

## Project Structure

finlaticswebdev_project3/
|
+-- components/
|   +-- ChatMessage.jsx
|   +-- ChunkSourceList.jsx
|   +-- DocumentCard.jsx
|   +-- PdfUploader.jsx
|
+-- lib/
|   +-- chunker.js
|   +-- claude.js
|   +-- claudeRAG.js
|   +-- db.js
|   +-- embedder.js
|   +-- gemini.js
|   +-- ollama.js
|   +-- vectorSearch.js
|
+-- pages/
|   +-- api/
|   |   +-- auth/
|   |   +-- chat.js
|   |   +-- process.js
|   |   +-- upload.js
|   |
|   +-- chat/
|   |   +-- [docId].js
|   |
|   +-- documents.js
|   +-- index.js
|
+-- prisma/
|   +-- schema.prisma
|
+-- sql/
|   +-- enable-pgvector.sql
|
+-- package.json
+-- README.md
+-- TUTORIAL.md

## Environment Variables

Create a .env.local file:

DATABASE_URL=your_supabase_pooler_url
DIRECT_URL=your_supabase_direct_url
GEMINI_API_KEY=your_gemini_api_key
LLM_PROVIDER=gemini

### Optional Claude

If Claude API access is available:

ANTHROPIC_API_KEY=your_anthropic_api_key

### Local Ollama

Ollama does not require an API key.

Run:

ollama run llama3.2:3b

Then use:

LLM_PROVIDER=ollama

## Installation

Clone the repository:

git clone https://github.com/kamalbalwani16/finlaticswebdev_project3.git

cd finlaticswebdev_project3

Install dependencies:

npm install

Generate Prisma Client:

npx prisma generate

Push the Prisma schema:

npx prisma db push

## Run Locally

Start the development server:

npm run dev

Open:

http://localhost:3000

## Using the Application

### 1. Upload a PDF

Open:

/documents

Upload a PDF document.

### 2. Process the Document

The application extracts PDF text, creates chunks, generates embeddings, and stores them in the vector database.

### 3. Open Chat

Open the processed document chat page.

### 4. Ask Questions

Example:

What is this document about?

Another example:

What is the Day-End Summary feature designed to solve?

The chatbot retrieves relevant document chunks and generates an answer from that context.

## API Endpoints

### Upload Document

POST /api/upload

Uploads a PDF document.

### Process Document

POST /api/process

Processes the uploaded document and generates embeddings.

### Chat

POST /api/chat

Example request:

{
  "query": "What is this document about?"
}

## Vector Search

Document chunks are converted into 384-dimensional embeddings using a local embedding model.

The embeddings are stored in PostgreSQL using pgvector.

The application performs similarity search to retrieve the most relevant chunks for each user query.

The retrieved context is then provided to the selected LLM.

## LLM Provider Selection

### Gemini

LLM_PROVIDER=gemini

Recommended for the deployed application.

### Ollama

LLM_PROVIDER=ollama

Requires Ollama running locally:

ollama run llama3.2:3b

### Claude

LLM_PROVIDER=claude

Requires:

ANTHROPIC_API_KEY=your_anthropic_api_key

## Deployment

The application can be deployed to Vercel.

Required Vercel environment variables:

DATABASE_URL
DIRECT_URL
GEMINI_API_KEY
LLM_PROVIDER

Recommended production configuration:

LLM_PROVIDER=gemini

Ollama is intended for local development because a locally running Ollama server is not directly available to a Vercel deployment.

## Testing

### Test local embeddings

node -e "const {embed}=require('./lib/embedder'); embed('This is a test.').then(v=>console.log('Embedding dimensions:',v.length))"

Expected:

Embedding dimensions: 384

### Test Chat API

PowerShell:

$body = @{ query = "What is this document about?" } | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/chat" -Method POST -ContentType "application/json" -Body $body

## Security

Never commit secrets to GitHub.

Keep these files local:

.env
.env.local

API keys and database credentials should be stored using environment variables.

## Key Features

- PDF document upload
- PDF text extraction
- Automatic document chunking
- Local vector embeddings
- 384-dimensional embeddings
- PostgreSQL + pgvector
- Semantic similarity search
- Retrieval-Augmented Generation
- Gemini integration
- Ollama local integration
- Claude integration
- Next.js API routes
- Vercel deployment

## Documentation

Detailed setup and implementation instructions are available in:

TUTORIAL.md

## Project

Finlatics Web Development - Project 3

GitHub:

https://github.com/kamalbalwani16/finlaticswebdev_project3
