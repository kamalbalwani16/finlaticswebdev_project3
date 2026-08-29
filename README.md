# \# Project 3 - AI RAG Document Chatbot

# 

# A full-stack Retrieval-Augmented Generation (RAG) chatbot that allows users to upload PDF documents, process them into searchable chunks, retrieve relevant information using vector similarity search, and generate grounded answers using an LLM.

# 

# \## Live Demo

# 

# \*\*Vercel Deployment:\*\*

# https://finlaticswebdev-project3-six.vercel.app/

# 

# \*\*GitHub Repository:\*\*

# https://github.com/kamalbalwani16/finlaticswebdev\_project3

# 

# \## Features

# 

# \* PDF document upload

# \* PDF text extraction

# \* Automatic text chunking

# \* Local semantic embeddings using `all-MiniLM-L6-v2`

# \* PostgreSQL database with `pgvector`

# \* Document-specific vector similarity search

# \* Retrieval-Augmented Generation (RAG)

# \* Gemini-powered answer generation

# \* Source and relevance display

# \* Grounded responses using uploaded document context

# \* Support for Gemini, Claude, and local Ollama as LLM providers

# 

# \## Tech Stack

# 

# \* Next.js 14

# \* React

# \* PostgreSQL

# \* Supabase

# \* Prisma

# \* pgvector

# \* Xenova Transformers

# \* Gemini API

# \* Claude API

# \* Ollama

# \* pdf-parse

# 

# \## RAG Pipeline

# 

# ```text

# PDF Upload

# &#x20;   ↓

# PDF Text Extraction

# &#x20;   ↓

# Text Chunking

# &#x20;   ↓

# Local Embeddings

# &#x20;   ↓

# PostgreSQL + pgvector

# &#x20;   ↓

# Vector Similarity Search

# &#x20;   ↓

# Relevant Document Chunks

# &#x20;   ↓

# Gemini / Claude / Ollama

# &#x20;   ↓

# Grounded Answer + Sources

# ```

# 

# \## How It Works

# 

# 1\. The user uploads a PDF document.

# 2\. The application extracts the text from the PDF.

# 3\. The extracted text is divided into smaller chunks.

# 4\. Each chunk is converted into a 384-dimensional embedding using `all-MiniLM-L6-v2`.

# 5\. The chunks and embeddings are stored in PostgreSQL using `pgvector`.

# 6\. When the user asks a question, the question is converted into an embedding.

# 7\. The application searches for the most relevant chunks from the selected document.

# 8\. The retrieved context is provided to the configured LLM.

# 9\. The LLM generates an answer using only the retrieved document context.

# 10\. The retrieved sources and relevance scores are displayed with the answer.

# 

# \## Environment Variables

# 

# Create a `.env` or `.env.local` file with the required environment variables:

# 

# ```env

# DATABASE\_URL=your\_database\_url

# DIRECT\_URL=your\_direct\_database\_url

# GEMINI\_API\_KEY=your\_gemini\_api\_key

# LLM\_PROVIDER=gemini

# ```

# 

# Never commit secret API keys or database credentials to GitHub.

# 

# \## Local Development

# 

# Install dependencies:

# 

# ```bash

# npm install

# ```

# 

# Generate Prisma Client:

# 

# ```bash

# npx prisma generate

# ```

# 

# Sync the database:

# 

# ```bash

# npx prisma db push

# ```

# 

# Start the development server:

# 

# ```bash

# npm run dev

# ```

# 

# Then open:

# 

# ```text

# http://localhost:3000

# ```

# 

# \## Project Structure

# 

# ```text

# components/

# &#x20; ChatMessage.jsx

# &#x20; ChunkSourceList.jsx

# &#x20; DocumentCard.jsx

# &#x20; PdfUploader.jsx

# 

# lib/

# &#x20; chunker.js

# &#x20; claude.js

# &#x20; claudeRAG.js

# &#x20; db.js

# &#x20; embedder.js

# &#x20; gemini.js

# &#x20; ollama.js

# &#x20; vectorSearch.js

# 

# pages/

# &#x20; index.js

# &#x20; documents.js

# &#x20; chat/\[docId].js

# &#x20; api/

# &#x20;   chat.js

# &#x20;   process.js

# &#x20;   upload.js

# 

# prisma/

# &#x20; schema.prisma

# 

# sql/

# &#x20; enable-pgvector.sql

# ```

# 

# \## LLM Providers

# 

# The application supports multiple LLM providers through the `LLM\_PROVIDER` environment variable.

# 

# \### Gemini

# 

# ```env

# LLM\_PROVIDER=gemini

# ```

# 

# \### Claude

# 

# ```env

# LLM\_PROVIDER=claude

# ```

# 

# \### Ollama

# 

# ```env

# LLM\_PROVIDER=ollama

# ```

# 

# Gemini is used as the default provider when `LLM\_PROVIDER` is not specified.

# 

# \## Project Status

# 

# The RAG document chatbot is fully deployed and available through the live Vercel demo.

# 

# \*\*Live Demo:\*\*

# https://finlaticswebdev-project3-six.vercel.app/

# 

# \*\*Repository:\*\*

# https://github.com/kamalbalwani16/finlaticswebdev\_project3



