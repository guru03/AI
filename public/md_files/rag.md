# LangChain, RAG, Large Vision Models & Stable Diffusion

<!-- ## Interview Questions & Answers -->

## *Section 2 : Retrieval-Augmented Generation (RAG) — Architecture & Design*

### Q13. What is RAG (Retrieval-Augmented Generation)? Why is it needed and how does it work?

RAG is an AI architecture that combines information retrieval with language generation
to produce accurate, grounded, and context-aware responses. It addresses the two
biggest limitations of standalone LLMs: static knowledge (cutoff date) and hallucinations.
How it works in 3 steps:

▸ Retrieval: When a user asks a question, the system searches an external knowledge
base (vector database) and fetches the most relevant document passages using
semantic similarity search.

▸ Augmentation: The retrieved passages are injected into the LLM's prompt alongside
the user's query as additional context.

▸ Generation: The LLM generates a response grounded in both the retrieved evidence
and its trained knowledge — reducing hallucination and enabling domain-specific,
up-to-date answers.

##

### Q14. What are the 5 key reasons RAG is preferred over simply fine-tuning an LLM for enterprise knowledge tasks?

▸ No Retraining Cost: Updating knowledge only requires updating the retrieval
database — not retraining the model (which costs millions of dollars for large models).

▸ Real-time Knowledge Updates: RAG can incorporate documents added today; a
fine-tuned model's knowledge is frozen at training time.

▸ Source Transparency: RAG can cite the specific documents it retrieved, enabling
users to verify answers — critical for legal, medical, and compliance use cases.

▸ Domain Flexibility: The same RAG system can switch knowledge bases (from HR
policies to product documentation) without retraining.

▸ Reduced Hallucination: Grounding responses in retrieved, verified documents
significantly reduces the risk of the LLM generating plausible-sounding but incorrect
information.

##

### Q15. Q15. Explain the Vector Database in RAG. What is it and how does similarity search work?

A vector database is a specialized database designed to store, manage, and search
high-dimensional vector embeddings. In RAG, every document chunk is converted into a
vector embedding — a numerical representation of its semantic meaning.
How similarity search works:

▸ Document Indexing: Each document chunk is passed through an embedding model
(e.g., OpenAI's text-embedding-ada-002) to generate a vector. All vectors are stored in
the vector database.

▸ Query Embedding: When a user submits a query, it is also converted into a vector
using the same embedding model.

▸ Similarity Search: The database computes the similarity between the query vector
and all stored document vectors using metrics like cosine similarity or dot product.

▸ Top-K Retrieval: The top K most similar document chunks are returned to be included
in the LLM prompt.

##

### Q16. Compare FAISS, ChromaDB, and Pinecone for RAG deployments. Which would you choose and why?

▸ FAISS (Facebook AI Similarity Search): Open-source library — not a full database.
Stores vectors in RAM. Extremely fast with GPU support. Best for: prototyping, research,
and small-to-medium datasets with full infrastructure control and zero cost.

▸ ChromaDB: Open-source vector database with Python-first SDK. Seamless
LangChain/LlamaIndex integration. Supports persistent storage and metadata filtering.
Best for: early-stage production systems, RAG prototypes moving to production, local
and cloud deployments.

▸ Pinecone: Fully managed, cloud-native vector database (Database-as-a-Service).
Auto-scalable, high availability, zero infrastructure management. Best for: enterprise
production RAG at scale — when you need reliability, low latency, and don't want to
manage infrastructure.

Decision framework: prototype → FAISS, startup/team production → ChromaDB,
enterprise production → Pinecone (or managed alternatives like Weaviate Cloud, Qdrant
Cloud).

##

### Q17. What is 'chunking' in RAG and why is choosing the right chunking strategy critical?

Chunking is the process of splitting large documents into smaller, manageable pieces
before creating embeddings and storing them in the vector database. It is one of the
most important design decisions in RAG because:

▸ Too Small (under 100 tokens): Individual sentences or fragments lose contextual
meaning. Retrieval returns isolated facts without sufficient surrounding context for the
LLM to generate a useful answer.

▸ Too Large (over 1000 tokens): Each chunk contains too much information. The
similarity search becomes less precise — you retrieve the right document but pollute the
context with irrelevant content.
Key chunking strategies:

▸ Fixed Size with Overlap: Split by token count with 10-20% overlap between adjacent
chunks (e.g., 500 tokens, 50-token overlap). Simple and widely used.

▸ Semantic Chunking: Split at natural semantic boundaries (paragraphs, sections, topic
shifts) rather than fixed token counts.

▸ Document-Structure-Aware Chunking: For structured documents (PDFs with headers,
tables), split by structural elements to preserve meaning.

##

### Q18. What are the key evaluation metrics for a RAG system? How do you know if your RAG is working well?

Retrieval Metrics (quality of the 'R' in RAG):

▸ Hit Rate / Recall@K: Does at least one relevant document appear in the top K
retrieved results? Measures coverage.

▸ MRR (Mean Reciprocal Rank): How high does the first relevant document appear in
the ranked list? Measures ranking quality.

▸ Contextual Relevance: Are the retrieved passages semantically aligned with the
query?
Generation Metrics (quality of the 'AG' in RAG):

▸ Faithfulness: Is the generated answer grounded in the retrieved context, or is the
model adding its own hallucinated content?

▸ Answer Relevance: Does the answer actually address what the user asked?

▸ Groundedness: Can every claim in the answer be traced back to a retrieved
document?
Production tools: RAGAS (open-source RAG evaluation framework), LangSmith
evaluation, or custom LLM-as-judge evaluation pipelines.

##

### Q19. What are the main challenges and failure modes of RAG systems in production?

▸ Retrieval Failure ('Garbage In, Garbage Out'): If the retriever doesn't find the right
documents — due to poor chunking, weak embedding model, or ambiguous queries —
the LLM will either hallucinate or provide an unhelpful response.

▸ Context Window Overload: Retrieving too many chunks can exceed the LLM's context
window or 'distract' the model with irrelevant information.

▸ Missing Content: If the answer doesn't exist in the knowledge base, the system must
gracefully say so rather than generating a plausible-sounding wrong answer.

▸ Stale Data: If the vector database isn't updated when source documents change, the
RAG system will answer based on outdated information.

▸ Latency: The retrieval step adds latency. For real-time user-facing applications,
embedding query + vector search + LLM generation must complete within acceptable
response time.

▸ Multi-step Reasoning Limitations: RAG excels at lookup but struggles when
answering requires synthesizing information across many documents or performing
complex calculations.

##

### Q20. How do you design prompts specifically for a RAG system to prevent hallucinations?

The RAG prompt template is the most critical defense against hallucination. Key
elements:

▸ Explicit Grounding Instruction: 'You are a helpful assistant. Answer the question using
ONLY the information provided in the context below. Do not use any prior knowledge.'

▸ Handling Missing Information: 'If the answer cannot be found in the context, respond
exactly with: I don't have enough information from the provided documents.'

▸ Source Citation: 'After each statement, include the source document name in
brackets: [Source: Document Name].'

▸ Context Injection Template: 'Question: {user_query} Context: {retrieved_documents}
Answer in clear, concise sentences based strictly on the context:'
The key principle: never let the LLM fall back to its training knowledge when grounded
context should be the authoritative source.

##

### Q21. What is Advanced RAG? How does it differ from Naive RAG?

▸ Naive RAG: Simple pipeline — embed documents, store in vector DB, retrieve top-K
chunks, pass to LLM. Works but has significant limitations in retrieval quality and context
relevance.

Advanced RAG techniques:

▸ Query Expansion/Rewriting: Use the LLM to rephrase or expand the user's query
before retrieval to capture more relevant results. Example: 'How do I cancel?' becomes
'cancellation policy, account deletion, subscription cancellation.'

▸ Hybrid Search: Combine dense vector search (semantic similarity) with sparse
keyword search (BM25) for better recall across different query types.

▸ Re-ranking: After initial retrieval, use a cross-encoder re-ranker model to re-score and
re-order results for higher precision before passing to the LLM.

▸ Hypothetical Document Embeddings (HyDE): Generate a hypothetical answer first,
embed it, and use it to retrieve documents — often more semantically aligned than the
original query.

▸ Contextual Compression: Filter retrieved chunks to extract only the sentences most
relevant to the specific query before injecting into the prompt.

##

### Q22. How would you design a RAG system for a large financial services company with strict data privacy requirements?

▸ On-Premise Deployment: Use a self-hosted LLM (LLaMA 3, Mistral) deployed in the
company's private infrastructure. No data leaves the organization.

▸ Private Vector Database: Deploy ChromaDB, Qdrant, or Weaviate on internal servers
— never use cloud-hosted vector database services for sensitive data.

▸ Data Classification Layer: Before indexing, classify documents and restrict retrieval
based on user clearance levels (role-based access control on the vector DB).

▸ PII Scrubbing: Before chunking and embedding, automatically detect and redact PII
(names, account numbers, SSNs) using rule-based filters and NLP classifiers.

▸ Audit Logging: Log every retrieval query, retrieved document IDs, and generated
response for compliance and audit trail purposes.

▸ Air-Gapped Embedding Model: Use a locally deployed embedding model (e.g., BGE,
E5, or Sentence Transformers) rather than external APIs.

##

### Q23. Describe a real-world end-to-end RAG system architecture for an enterprise Q&A chatbot

▸ Data Ingestion Layer: Scheduled pipelines ingest documents from SharePoint,
Confluence, S3 buckets. Chunked, embedded, and stored in vector DB. Change
detection to re-index updated documents.

▸ Vector Database: Pinecone or Weaviate for production. Metadata (document title,
date, department, access level) stored alongside vectors for filtered retrieval.

▸ Query Processing: User query → language detection → query expansion
(LLM-powered rewrite) → embedding generation → vector search → re-ranking → top-5
chunk selection.

▸ LLM Generation: RAG prompt template with retrieved context → LLM (GPT-4 or
Claude) → response with citations.

▸ Safety Layer: Input safety classifier (detect harmful/off-topic queries) + output PII filter
before displaying to user.

▸ Observability: LangSmith or custom logging for query traces, latency metrics, retrieval
quality monitoring, and hallucination detection.

##
