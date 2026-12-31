export const projects = [
  {
    id:'novatech', name:'NovaTech KnowledgeHub', type:'Flagship · Document search', repo:'enterprise-rag-app', art:1,
    description:'I built a search assistant that answers questions about company policies and links each answer to the original document.',
    result:'Hit Rate@1 rose from 80% to 86.7% across 90 synthetic queries, adding 122 ms per search.',
    problem:'A relevant passage can be buried under similar results. I wanted to know how often the right passage ranked first.',
    approach:'I ran the same 90 synthetic questions against 15 documents twice, first with vector search alone and then with a local FlashRank reranker.',
    architecture:'FastAPI sends questions to a LangGraph planner. For document queries, Gemini embeds the query, Qdrant retrieves passages and FlashRank reorders them before the model writes a cited response.',
    trade:'Reranking added 122 ms to average retrieval time. The benchmark measures passage ranking on this test set. Answer quality and real employee queries still need separate evaluation.',
    tools:'LangGraph, Qdrant, FlashRank, Gemini embeddings, FastAPI',
    demo:'https://enterprise-rag-app.vercel.app/'
  },
  {
    id:'ensemble', name:'Ensemble', type:'Speech synthesis', repo:'Ensemble', art:0,
    description:'I built an audio drama studio that casts voices for characters in a PDF or EPUB and streams their dialogue as the script takes shape.',
    result:'42 automated tests cover the pipeline from parsing to WebSocket streaming.',
    problem:'When an author writes “she replied,” the identity of the speaker may depend on a conversation several pages earlier.',
    approach:'I carry context from previous scenes into the script and keep voice assignments in an editable cast sheet.',
    architecture:'A parser splits chapters into scenes. The director assigns speakers and pacing, Kokoro synthesises each line and FastAPI streams audio and dialogue to a React teleprompter.',
    trade:'A rolling history limits how much text the director processes at once. It can miss clues outside that window, so readers can review the cast before production.',
    tools:'Python, FastAPI, Kokoro-82M, ONNX Runtime, React'
  },
  {
    id:'gitpulse', name:'GitPulse', type:'Developer tools', repo:'gitpulse', art:2,
    description:'Ask a question about a repository and watch the agent inspect files, search code and trace changes through Git.',
    result:'Six MCP tools stream their calls and results to the browser. Each run is capped at 15 steps.',
    problem:'Understanding a change often means moving between a file, the diff and the history that explains it.',
    approach:'I gave the agent a small set of inspection tools and made each call visible so developers can check the evidence behind an answer.',
    architecture:'FastAPI runs a tool loop against a FastMCP server. Server-Sent Events carry tool calls, results and the final response to Streamlit.',
    trade:'A step limit bounds the work per request. A question spanning many files may need a more focused follow-up.',
    tools:'Python, FastMCP, FastAPI, Git, Server-Sent Events'
  },
  {
    id:'email-agent', name:'Email Agent', type:'Workflow automation', repo:'EmailAgent', art:3,
    description:'I built a Gmail assistant that sorts requests by intent and urgency, then drafts replies for a person to review.',
    result:'Each draft can draw on up to five prior emails from the sender. Reviewers can edit, approve or reject it.',
    problem:'A reply to a follow-up email is easy to get wrong if the earlier conversation is missing.',
    approach:'I retrieve recent messages before drafting and keep sending separate from generation so the reviewer controls what leaves the inbox.',
    architecture:'Composio connects Gmail to FastAPI. LangGraph routes the email, retrieves history from PostgreSQL and pauses for review in Streamlit.',
    trade:'Limiting history keeps prompts small, but older commitments can fall outside those five messages. Human review adds a step before sending.',
    tools:'LangGraph, FastAPI, PostgreSQL, SQLAlchemy, Composio',
    demo:'https://email-agent-1.streamlit.app/'
  }
];
