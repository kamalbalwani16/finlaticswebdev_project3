Project 3 - AI RAG Document Chatbot

A full-stack Retrieval-Augmented Generation (RAG) chatbot that allows users to upload PDF documents, process them into searchable chunks, retrieve relevant information using vector similarity search, and generate grounded answers using an LLM.

Live Demo

Vercel Deployment:

https://finlaticswebdev-project3-six.vercel.app/

GitHub Repository:

https://github.com/kamalbalwani16/finlaticswebdev_project3

Features
PDF document upload
PDF text extraction
Automatic text chunking
Local semantic embeddings using all-MiniLM-L6-v2
PostgreSQL database with pgvector
Document-specific vector similarity search
Retrieval-Augmented Generation (RAG)
Gemini-powered answer generation
Source and relevance display
Grounded responses using uploaded document context
Support for Gemini, Claude, and local Ollama as LLM providers
Tech Stack
Next.js 14
React
PostgreSQL
Supabase
Prisma
pgvector
Xenova Transformers
Gemini API
Claude API
Ollama
pdf-parse
RAG Pipeline
PDF Upload
    ↓
PDF Text Extraction
    ↓
Text Chunking
    ↓
Local Embeddings
    ↓
PostgreSQL + pgvector
    ↓
Vector Similarity Search
    ↓
Relevant Document Chunks
    ↓
Gemini / Claude / Ollama
    ↓
Grounded Answer + Sources
How It Works
The user uploads a PDF document.
The application extracts the text from the PDF.
The extracted text is divided into smaller chunks.
Each chunk is converted into a 384-dimensional embedding using all-MiniLM-L6-v2.
The chunks and embeddings are stored in PostgreSQL using pgvector.
When the user asks a question, the question is converted into an embedding.
The application searches for the most relevant chunks from the selected document.
The retrieved context is provided to the configured LLM.
The LLM generates an answer using the retrieved document context.
The retrieved sources and relevance scores are displayed with the answer.
Environment Variables

Create a .env or .env.local file with the required environment variables:

DATABASE_URL=your_database_url
DIRECT_URL=your_direct_database_url
GEMINI_API_KEY=your_gemini_api_key
LLM_PROVIDER=gemini

Never commit secret API keys or database credentials to GitHub.

Local Development

Install dependencies:

npm install

Generate Prisma Client:

npx prisma generate

Sync the database:

npx prisma db push

Start the development server:

npm run dev

Then open:

http://localhost:3000
Project Structure
components/
  ChatMessage.jsx
  ChunkSourceList.jsx
  DocumentCard.jsx
  PdfUploader.jsx

lib/
  chunker.js
  claude.js
  claudeRAG.js
  db.js
  embedder.js
  gemini.js
  ollama.js
  vectorSearch.js

pages/
  index.js
  documents.js
  chat/[docId].js
  api/
    chat.js
    process.js
    upload.js

prisma/
  schema.prisma

sql/
  enable-pgvector.sql
LLM Providers

The application supports multiple LLM providers through the LLM_PROVIDER environment variable.

Gemini
LLM_PROVIDER=gemini
Claude
LLM_PROVIDER=claude
Ollama
LLM_PROVIDER=ollama

Gemini is used as the default provider when LLM_PROVIDER is not specified.

Project Status

The RAG document chatbot is fully deployed and available through the live Vercel demo.

Live Demo:

https://finlaticswebdev-project3-six.vercel.app/

Repository:

https://github.com/kamalbalwani16/finlaticswebdev_project3