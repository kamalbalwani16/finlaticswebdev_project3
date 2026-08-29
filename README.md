# Project 3 - AI RAG Document Chatbot

A full-stack Retrieval-Augmented Generation (RAG) chatbot that allows users to upload PDF documents, process them into searchable chunks, retrieve relevant information using vector similarity search, and generate grounded answers using an LLM.

## Live Demo

**Vercel Deployment:**

https://finlaticswebdev-project3-six.vercel.app/

**GitHub Repository:**

https://github.com/kamalbalwani16/finlaticswebdev_project3

## Features

- PDF document upload
- PDF text extraction
- Automatic text chunking
- Local semantic embeddings using `all-MiniLM-L6-v2`
- PostgreSQL database with `pgvector`
- Document-specific vector similarity search
- Retrieval-Augmented Generation (RAG)
- Gemini-powered answer generation
- Source and relevance display
- Grounded responses using uploaded document context
- Support for Gemini, Claude, and local Ollama as LLM providers

## Tech Stack

- Next.js 14
- React
- PostgreSQL
- Supabase
- Prisma
- pgvector
- Xenova Transformers
- Gemini API
- Claude API
- Ollama
- pdf-parse

## RAG Pipeline

```text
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