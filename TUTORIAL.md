# AI RAG Document Chatbot — Tutorial

## 1. Project Overview

This project is an AI-powered Retrieval-Augmented Generation (RAG) Document Chatbot.

Users can upload PDF documents, which are processed into text chunks and converted into vector embeddings. Relevant chunks are retrieved using vector similarity search, and an AI model generates answers based on the retrieved document context.

## 2. Features

* Upload PDF documents
* Extract text from PDFs
* Split documents into searchable chunks
* Generate vector embeddings for chunks
* Store embeddings using PostgreSQL and pgvector
* Perform vector similarity search
* Retrieve relevant document context
* Generate AI-powered answers
* Maintain document and chunk relationships
* Web-based chatbot interface

## 3. Technology Stack

* Next.js
* React
* PostgreSQL
* pgvector
* Prisma ORM
* AI/LLM API
* PDF text extraction
* Vector embeddings

## 4. Project Structure

```text
finlaticswebdev_project3/
├── components/          # Frontend components
├── lib/                 # Database and application utilities
├── pages/               # Next.js pages and API routes
├── prisma/              # Prisma schema
├── sql/                 # Database/pgvector SQL
├── public/              # Static assets
├── README.md            # Project documentation
├── TUTORIAL.md          # This tutorial
├── package.json         # Project dependencies and scripts
└── .gitignore           # Ignored files and secrets
```

## 5. Database Schema

The project uses two main Prisma models.

### Document

The `Document` table stores uploaded document information:

* `id`
* `title`
* `content`
* `createdAt`

Each document can contain multiple chunks.

### Chunk

The `Chunk` table stores the searchable pieces of each document:

* `id`
* `content`
* `embedding`
* `documentId`

The `embedding` field uses a 384-dimensional PostgreSQL vector.

The `documentId` connects each chunk to its parent document.

## 6. Environment Variables

Create a `.env` file in the project root.

Configure the required database and AI API environment variables according to the project configuration.

Example:

```env
DATABASE_URL="your_database_connection_string"
DIRECT_URL="your_direct_database_connection_string"
AI_API_KEY="your_ai_api_key"
```

Do not commit real API keys, database passwords, or other secrets to GitHub.

## 7. Install Dependencies

Open a terminal in the project directory and run:

```bash
npm install
```

## 8. Generate Prisma Client

Run:

```bash
npx prisma generate
```

This generates the Prisma Client used by the application.

## 9. Database Setup

Make sure PostgreSQL and the pgvector extension are configured.

Then apply the Prisma schema/database changes:

```bash
npx prisma db push
```

If the project uses migrations, migrations can also be applied using:

```bash
npx prisma migrate deploy
```

## 10. Run the Application

Start the development server:

```bash
npm run dev
```

The application will normally be available at:

```text
http://localhost:3000
```

## 11. Uploading a Document

1. Open the application.
2. Upload a PDF document.
3. The application extracts the PDF text.
4. The extracted text is stored with the document.
5. The document is divided into smaller chunks.
6. Embeddings are generated for the chunks.
7. The chunks and embeddings are stored in PostgreSQL.

## 12. RAG Question Answering

After uploading a document:

1. Enter a question related to the document.
2. The application converts the question into an embedding.
3. Vector similarity search finds the most relevant chunks.
4. The retrieved chunks are provided as context to the AI model.
5. The AI generates an answer using the retrieved document context.

This prevents the chatbot from relying only on general model knowledge and allows it to answer questions using the uploaded document.

## 13. Checking Documents and Chunks

Prisma Studio can be used to inspect the database.

Run:

```bash
npx prisma studio
```

Then open:

```text
http://localhost:5555
```

The `Document` and `Chunk` tables can be inspected from Prisma Studio.

The `Chunk` table contains the individual text chunks and their associated document IDs.

## 14. Production Deployment

The application can be deployed using Vercel.

Before deploying, configure all required environment variables in the Vercel project settings.

After deployment, test:

* Application loading
* PDF upload
* Document processing
* Chunk creation
* Question answering
* Database connectivity

## 15. Live Demo

Live application:

https://finlaticswebdev-project3-six.vercel.app

## 16. Repository

GitHub repository:

https://github.com/kamalbalwani16/finlaticswebdev_project3

## 17. Important Security Note

Never commit `.env` files, API keys, database passwords, or other private credentials to the repository.

Use environment variables for all secrets in local development and production deployment.
