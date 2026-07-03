# RAG PDF Chatbot

## Overview
This project is an AI-powered RAG (Retrieval-Augmented Generation) chatbot that allows users to upload PDF documents and ask natural language questions. The chatbot retrieves relevant content from the PDF and generates accurate responses using Google Gemini.

## Features
- Upload PDF documents
- Extract and process text
- Text chunking
- Vector embeddings
- FAISS vector database
- Semantic search
- AI-generated answers using Google Gemini
- Simple Streamlit interface

## Tech Stack
- Python
- Streamlit
- LangChain
- Google Gemini API
- FAISS
- PyPDF2
- Sentence Transformers

## Project Workflow
1. Upload PDF
2. Extract text
3. Split into chunks
4. Create embeddings
5. Store in FAISS
6. Retrieve relevant chunks
7. Generate answer using Gemini

## Installation

git clone <your-github-link>

cd RAG-PDF-Chatbot

pip install -r requirements.txt

streamlit run app.py

## Screenshots
(Add 2–3 screenshots here)

## Future Improvements
- Multiple PDF support
- Chat history
- Voice input
- Source citations
