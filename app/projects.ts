export const projects = [
  {
    name: 'Ensemble', type: 'Speech synthesis', repo: 'Ensemble',
    line: 'From a book to a full cast',
    description: 'A reader for PDF and EPUB books that turns prose into a script, assigns voices to the cast and streams each line as it’s spoken.',
    question: 'Who said that?',
    detail: 'A line like “she replied” can refer to someone introduced in an earlier scene. Ensemble carries context across scenes and keeps an editable cast sheet so the same character can keep the same voice throughout a book.',
    build: 'The browser receives dialogue and Kokoro audio over WebSockets. For longer books, a batch job exports chapters as WAV or MP3 and can resume after an interruption.',
    tools: 'Python, FastAPI, Kokoro-82M, ONNX Runtime, React'
  },
  {
    name: 'NovaTech KnowledgeHub', type: 'Information retrieval', repo: 'enterprise-rag-app',
    line: 'Is a better first result worth 122 ms?',
    description: 'A document assistant that answers questions about company policies and points readers to the source. I tested how often the right result came first.',
    question: 'What changed with reranking?',
    detail: 'I compared Qdrant vector search with the same search followed by a FlashRank cross-encoder. Across 90 synthetic queries on 15 documents, the target appeared first for 78 queries, up from 72.',
    build: 'Mean reciprocal rank rose from 0.884 to 0.925. Average retrieval time increased from 966.3 to 1,088.4 ms. These figures measure search on this dataset, not the quality of generated answers.',
    tools: 'LangGraph, Qdrant, FlashRank, Gemini embeddings, FastAPI',
    demo: 'https://enterprise-rag-app.vercel.app/'
  },
  {
    name: 'GitPulse', type: 'Developer tools', repo: 'gitpulse',
    line: 'Ask what changed in a repository',
    description: 'A codebase assistant that can read a diff, search for a symbol and check recent commits. You can follow the tools it calls as it works.',
    question: 'How much can the agent do?',
    detail: 'The agent chooses from six FastMCP tools. File reads are scoped to the selected repository, with checks for path boundaries, binary data and file size.',
    build: 'Each run has a configurable step limit. FastAPI streams tool calls and results to the interface through Server-Sent Events, so you can see the evidence behind the response.',
    tools: 'Python, FastMCP, FastAPI, Git, Server-Sent Events'
  },
  {
    name: 'Email Agent', type: 'Workflow automation', repo: 'EmailAgent',
    line: 'Draft a reply with the conversation in view',
    description: 'A Gmail assistant that classifies incoming messages, looks up earlier correspondence and drafts a response for review.',
    question: 'Where does a person step in?',
    detail: 'A review step pauses the LangGraph workflow so a person can edit, accept or reject the draft. The API separates reviewing a reply from sending it.',
    build: 'PostgreSQL supplies up to five earlier messages from the sender. Composio handles the Gmail integration and sends replies in the original thread.',
    tools: 'LangGraph, FastAPI, PostgreSQL, SQLAlchemy, Composio'
  }
];
