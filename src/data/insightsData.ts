export interface InsightCodeSnippet {
  label: string;
  content: string;
}

export interface TechnicalInsightEntry {
  id: string;
  index: string;
  title: string;
  group: string;
  explanation: string;
  howItWorks: string[];
  keyComponents: string[];
  practicalExample: string;
  codeSnippet?: InsightCodeSnippet;
  realWorldApplications: string[];
  projectConnection: string;
  trainingNotes: string | null;
  hasVerifiedConnection: boolean;
}

export const DEFAULT_TRAINING_NOTES_COPY =
  'Personal training notes will be added as practical experiences are documented.';

export const TECHNICAL_INSIGHTS_CONTENT: TechnicalInsightEntry[] = [
  {
    id: 'generative-ai',
    index: '01',
    title: 'Generative AI',
    group: 'Foundations',
    explanation:
      'Generative AI refers to machine learning models trained to learn the underlying patterns and probability distributions of data so they can produce new content — such as text, code, images, or audio — rather than only classifying or predicting labels for existing inputs. Unlike traditional discriminative AI (which distinguishes between known categories like spam vs. not spam), generative models synthesize original outputs conditioned on a prompt or input context.',
    howItWorks: [
      'A large neural network is trained on diverse datasets to predict missing or next elements (for example, the next token in a sentence or denoised pixels in an image).',
      'During training, model parameters adjust to minimize prediction error, capturing grammar, structure, style, and factual relationships present in the data.',
      'At inference time, a user supplies a prompt or conditioning input that guides the learned distribution.',
      'The model iteratively samples or refines outputs step by step until a complete response, image, audio clip, or code block is generated.',
    ],
    keyComponents: [
      'Foundation models (text, vision, multimodal, and audio)',
      'Training data and self-supervised learning objectives',
      'Model inference and sampling controls (such as temperature)',
      'Modalities: text, code, images, audio, and video generation',
      'Evaluation and grounding to manage factual errors',
    ],
    practicalExample:
      'Asking a generative text model to draft a concise summary of a course unit from uploaded notes produces newly phrased prose tailored to the prompt — whereas a traditional classifier would only assign a predefined topic label like "DBMS".',
    realWorldApplications: [
      'Drafting technical documentation, summaries, and emails',
      'Generating and refactoring source code inside developer tools',
      'Creating visual concepts, diagrams, and audio narration',
      'Powering conversational assistants over internal knowledge bases',
    ],
    projectConnection:
      'Generative text models sit at the core of every workflow in this journal — from drafting answers over study notes in the Day 2 AI Course Assistant to synthesizing research explanations, documentation guides, GitHub profile summaries, and examination timetables on Days 3 and 4.',
    trainingNotes: null,
    hasVerifiedConnection: true,
  },
  {
    id: 'llms',
    index: '02',
    title: 'Large Language Models',
    group: 'Foundations',
    explanation:
      'A Large Language Model (LLM) is a deep neural network based on the Transformer architecture trained on massive volumes of text and code to understand and generate human language. Rather than reading whole words directly, LLMs split text into tokens (subwords, characters, or punctuation) and predict the most probable next token inside a finite context window. Because they generate statistically plausible text rather than querying a verified truth table, LLMs can produce hallucinations — confident-sounding statements that are factually incorrect or unsupported.',
    howItWorks: [
      'Tokenization converts input text into numerical token IDs using a learned vocabulary.',
      'Each token is mapped to an embedding vector capturing its semantic representation plus positional information.',
      'Transformer layers apply the self-attention mechanism so every token can weigh relationships with other tokens in the prompt (for example, resolving pronouns or tracking constraints).',
      'Feed-forward layers refine those representations across dozens of stacked blocks.',
      'An output layer assigns probabilities across the vocabulary to select the next token, repeating autoregressively until a stop condition is reached.',
    ],
    keyComponents: [
      'Tokens and tokenizer vocabularies',
      'Transformer architecture and self-attention mechanism',
      'Context window (maximum input + output token budget)',
      'Pre-training vs. instruction tuning and inference',
      'Limitations: hallucinations, knowledge cutoffs, and token latency',
    ],
    practicalExample:
      'Different LLM families excel in different trade-offs: Google Gemini offers fast multimodal and tool-calling capabilities, Anthropic Claude is widely used for structured reasoning and coding, and DeepSeek provides capable open-weight and API reasoning models. Choosing among them balances quality, speed, context size, and cost.',
    realWorldApplications: [
      'Natural-language querying and question answering',
      'Code explanation, debugging, and structured data extraction',
      'Multi-step tool calling inside automated workflows',
      'Summarization and translation across technical documents',
    ],
    projectConnection:
      'Three LLM providers are visibly used across your uploaded workflows: Google Gemini (Day 2 AI Course Assistant, Day 3 College Knowledge Assistant, Day 3 Student Research AI Agent, Day 4 CampusMind AI), Anthropic Claude (Academic Data and Resource agents in Day 4 CampusMind AI), and DeepSeek (Day 3 MCP7, n8n-MCP GitHub Demo, Day 4 Zomato MCP Server, and Day 4 Scheduling Agent).',
    trainingNotes: null,
    hasVerifiedConnection: true,
  },
  {
    id: 'agentic-ai',
    index: '03',
    title: 'Agentic AI',
    group: 'Agent Architecture',
    explanation:
      'Agentic AI describes AI systems designed to pursue a goal across multiple steps by reasoning, choosing actions, invoking external tools, observing results, and adapting their next step — rather than stopping after a single text reply. Traditional AI follows a fixed one-shot input-to-output path, whereas agentic systems operate in a feedback loop that can be fully autonomous for low-risk tasks or human-supervised when actions affect real accounts, schedules, or records.',
    howItWorks: [
      'The system receives an objective or user request along with rules and success boundaries.',
      'It plans or breaks the goal down into smaller reasoning or tool-use decisions.',
      'It invokes relevant external tools (such as web requests, vector search, calculators, or MCP servers) to gather facts or take actions.',
      'It reads the tool output, stores context in memory, and evaluates whether additional steps are needed.',
      'Once satisfied (or when human approval is required), it delivers a final grounded response or escalates uncertainty.',
    ],
    keyComponents: [
      'Goal-driven orchestration and iterative reasoning loops',
      'Tool calling and structured action execution',
      'Short-term conversational memory and state tracking',
      'Feedback inspection and error recovery',
      'Autonomy boundaries and human-in-the-loop review',
    ],
    practicalExample:
      'Instead of merely answering "how do I check my GitHub repos?", an agentic workflow inspects the request, calls a GitHub tool to list actual repositories, checks what information is missing, calls another tool if needed, and compiles an evidence-based profile summary.',
    realWorldApplications: [
      'Developer assistants that query documentation and repository state',
      'Academic and research helpers that retrieve verified source passages',
      'Operational workflows combining validation checks with human approval',
      'Multi-step scheduling, triage, and customer-support automation',
    ],
    projectConnection:
      'Reflected across the Day 1 and Day 3 repository titles and visibly demonstrated in the Day 3 Student Research AI Agent (HTTP Request tool), Developer Documentation Assistant (3 MCP Client calls), GitHub Assistant (iterative GitHub MCP calls), and Day 4 CampusMind AI (flagging capacity risks under "Problems Needing a Human").',
    trainingNotes: null,
    hasVerifiedConnection: true,
  },
  {
    id: 'ai-agents',
    index: '04',
    title: 'AI Agents',
    group: 'Agent Architecture',
    explanation:
      'An AI Agent is the concrete software unit that implements agentic behavior. It pairs an LLM (the reasoning engine) with system instructions, conversational memory, and callable tools so it can decide what to do next based on incoming inputs. In a single-agent architecture, one central agent coordinates all available tools and produces the final answer.',
    howItWorks: [
      'An incoming trigger (such as a chat message) passes the user prompt and session ID to the agent.',
      'The agent loads prior turns from memory and combines them with its system prompt instructions.',
      'The LLM decides whether it can answer directly or must invoke a connected tool with structured arguments.',
      'If a tool is called, the agent waits for the returned data and feeds it back into the LLM reasoning loop.',
      'The final output is returned to the user and appended to session memory for follow-up questions.',
    ],
    keyComponents: [
      'LLM reasoning engine (chat model node)',
      'System prompt defining role, rules, and output constraints',
      'Callable tools (HTTP Request, Vector Store, Calculator, MCP tools)',
      'Session memory (such as Simple Memory / Chat Memory)',
      'Execution trace and logs for inspecting tool calls',
    ],
    practicalExample:
      'In a single-agent n8n setup, a Student Research Assistant Chat trigger feeds into an AI Agent configured with Google Gemini, Simple Memory (window length 5), and an HTTP Request GET tool — allowing the agent to retain follow-up context while fetching reference data when required.',
    codeSnippet: {
      label: 'Agent execution loop (conceptual)',
      content: `Input (prompt + sessionId)
  -> Combine system instructions + memory + tool schemas
  -> LLM decides: answer directly OR call tool(args)
  -> Observe tool result -> repeat if needed
  -> Return final response & update memory`,
    },
    realWorldApplications: [
      'Internal helpdesk and handbook Q&A bots',
      'Research assistants that fetch live API or encyclopedia data',
      'Code-repository and documentation lookup assistants',
      'Conversational front-ends for business tools and databases',
    ],
    projectConnection:
      'Every Day 2–Day 4 n8n project demonstrates this pattern clearly: Day 2 AI Course Assistant (Gemini + Chat Memory + Query Data Tool), Day 3 Student Research AI Agent (Gemini + Simple Memory + HTTP Request), Day 3 RAG-Retrieve Workflow, Day 3 MCP7 & GitHub MCP Demo, and Day 4 Zomato MCP Server.',
    trainingNotes: null,
    hasVerifiedConnection: true,
  },
  {
    id: 'rag',
    index: '05',
    title: 'Retrieval-Augmented Generation (RAG)',
    group: 'Retrieval Systems',
    explanation:
      'Retrieval-Augmented Generation (RAG) is a pattern that grounds an LLM in external, up-to-date, or private documents by retrieving relevant text passages at query time and placing them inside the model prompt. Unlike model fine-tuning — which adjusts neural weights during an expensive training run to learn style or specialized behavior — RAG keeps the base model unchanged and lets you update knowledge simply by ingesting new documents.',
    howItWorks: [
      'Document ingestion accepts source files (such as PDFs or study notes) via a form, folder, or API.',
      'Text extraction parses raw text from the file format and splits it into manageable overlapping chunks.',
      'An embedding model converts each chunk into a numerical vector.',
      'Chunks and their embeddings (plus metadata) are written into a vector store.',
      'When a user asks a question, the query is embedded using the same embedding model.',
      'Similarity search retrieves the top-matching chunks from the vector store.',
      'Retrieved passages are injected into the LLM prompt as context so the generated response stays grounded in source material.',
    ],
    keyComponents: [
      'Document loaders and text extractors (e.g., Extract From PDF)',
      'Text chunking and metadata preservation',
      'Shared embedding model (must match between ingestion and retrieval)',
      'Vector store for indexed retrieval',
      'Grounded system prompt instructing the model to rely on retrieved context',
    ],
    practicalExample:
      'When a student asks "summarize unit 4" or "what are the Semester 7 courses?", the workflow searches indexed study notes or the college curriculum PDF, pulls only the matching passages into the prompt, and answers with citations instead of guessing from memory.',
    realWorldApplications: [
      'University regulation and curriculum assistants',
      'Course-material study tutors and exam prep companions',
      'Enterprise policy, HR, and product documentation search',
      'Legal and compliance document review with source attribution',
    ],
    projectConnection:
      'Directly implemented in two projects: Day 2 AI Course Assistant (uploads dbms_course_info.txt and dbms_study_notes.txt via an n8n form into a store queried by Query Data Tool) and Day 3 Intelligent College Knowledge and Academic Assistant (splits 245-page PDF ingestion into 630 vector items in Simple Vector Store from the Gemini RAG-Retrieve Workflow).',
    trainingNotes: null,
    hasVerifiedConnection: true,
  },
  {
    id: 'embeddings-vector-search',
    index: '06',
    title: 'Embeddings and Vector Search',
    group: 'Retrieval Systems',
    explanation:
      'Embeddings are dense arrays of floating-point numbers (vectors) that represent the semantic meaning of text, code, or media inside a high-dimensional space. Phrases with similar intent land near one another even when they use different words. Vector search locates the closest stored vectors to a query vector — commonly using cosine similarity, which measures the angle between two vectors regardless of their raw length — powering the retrieval stage of RAG.',
    howItWorks: [
      'Each document chunk is passed through an embedding model that outputs a fixed-length vector (hundreds to thousands of dimensions).',
      'Those vectors and original text chunks are stored inside a vector store or vector database.',
      'At query time, the user question is transformed into a vector by the exact same embedding model.',
      'The store computes similarity scores (such as cosine similarity, where 1.0 indicates closely aligned direction) between the query vector and stored vectors.',
      'The highest-scoring top-k chunks are returned as context to the LLM.',
    ],
    keyComponents: [
      'Embedding models (consistent across index and query paths)',
      'Vector dimensions (size of each numeric representation)',
      'Cosine similarity and nearest-neighbor search',
      'Vector stores (in-memory for demos vs. persistent vector databases in production)',
      'Metadata fields (filename, page, or section identifiers)',
    ],
    practicalExample:
      'A query asking for "ACID database rules" matches a chunk discussing "Atomicity, Consistency, Isolation, and Durability in transactions" even if the word "rules" never appears in the source note, because both map to nearby points in embedding space.',
    realWorldApplications: [
      'Semantic search across PDFs, wikis, and tickets',
      'RAG retrieval pipelines for grounded chat assistants',
      'Code similarity search and deduplication',
      'Recommendation engines matching user intent to catalog items',
    ],
    projectConnection:
      'Visible across your uploaded workflows: Day 2 AI Course Assistant connects a shared Embeddings node to both "Insert Data to Store" and "Query Data Tool" (ensuring matching vector spaces), while Day 3 College Handbook ingestion uses Google Embeddings and Simple Vector Store (630 embedded chunks queried via the college_HandBook tool).',
    trainingNotes: null,
    hasVerifiedConnection: true,
  },
  {
    id: 'n8n-automation',
    index: '07',
    title: 'n8n Workflow Automation',
    group: 'Orchestration',
    explanation:
      'n8n is a visual, node-based workflow automation platform that connects triggers, APIs, databases, credentials, and AI models into repeatable pipelines. Each node performs a discrete operation and passes structured JSON (or binary files) along connections to downstream nodes. Workflows can run manually, on a schedule, from hosted forms, via webhooks, or through interactive chat triggers — making n8n an effective orchestration layer for agentic systems.',
    howItWorks: [
      'A trigger node starts execution (manual click, form submission, webhook HTTP request, chat message, or MCP server event).',
      'Each node receives items from the previous node, transforms data or calls an external service using stored credentials, and emits structured output.',
      'Branching, memory, sub-nodes (models, embeddings, tools), and formatting nodes shape how data moves through the graph.',
      'Execution logs record timing, token counts, errors, and item payloads at every node for debugging and verification.',
    ],
    keyComponents: [
      'Triggers (Manual, Form, Chat, Webhook, MCP Server)',
      'Action nodes (Gmail, HTTP Request, Extract from File, Edit Fields)',
      'AI sub-nodes (Chat Models, Memory, Embeddings, Vector Stores, Tools)',
      'Credentials vault for API keys and OAuth connections',
      'Canvas editor, execution logs, and form/chat test views',
    ],
    practicalExample:
      'A manual trigger linked to a Gmail "Send a message" node sends an automated email in under a second and exposes the returned message ID, thread ID, and SENT label inside the execution log panel.',
    realWorldApplications: [
      'Automated notifications, email dispatch, and form processing',
      'Document ingestion pipelines for RAG knowledge bases',
      'Prototyping single- and multi-agent AI assistants visually',
      'Bridging webhooks, third-party APIs, and custom MCP tools',
    ],
    projectConnection:
      'Every project across Days 1–4 is orchestrated in n8n: Day 1 Email Send Workflow (manual trigger + Gmail), Day 2 AI Course Assistant (form + ingestion + RAG chat), Day 3 College Handbook ingestion/retrieval, Student Research Agent, MCP7 & GitHub MCP workflows, and Day 4 Zomato MCP, Calculator MCP Server, and CampusMind multi-agent chain.',
    trainingNotes: null,
    hasVerifiedConnection: true,
  },
  {
    id: 'mcp',
    index: '08',
    title: 'Model Context Protocol (MCP)',
    group: 'Protocols & Tooling',
    explanation:
      'The Model Context Protocol (MCP) is an open standard introduced to give AI applications a consistent way to discover and use external tools, data sources, and prompt templates. Instead of writing custom one-off glue code for every pairing of model and integration, MCP defines a client-server contract: an MCP Host (the AI app) runs an MCP Client that communicates with one or more MCP Servers exposing standardized capabilities.',
    howItWorks: [
      'An MCP Server declares the capabilities it offers (tools, resources, and/or prompts) with structured schemas.',
      'An MCP Host initializes an MCP Client and connects to the server over a supported transport (such as Streamable HTTP or local stdio).',
      'The client discovers available tools and their input schemas automatically.',
      'When the LLM decides to use a capability, the client sends a structured tools/call request to the server.',
      'The server executes the operation and returns a structured response that the LLM incorporates into its answer.',
    ],
    keyComponents: [
      'MCP Host (AI application or agent runtime)',
      'MCP Client (protocol connector embedded in the host)',
      'MCP Server (external or custom capability provider)',
      'Primitives: Tools (actions), Resources (readable data), Prompts (templates)',
      'MCP Inspector for live connection and tools/call testing',
    ],
    practicalExample:
      'Unlike an ordinary REST API — where developers manually hardcode endpoints, HTTP methods, and custom wrappers for every agent — an MCP server advertises its own tool names and parameter schemas dynamically so any MCP-compatible client can discover and invoke them uniformly.',
    realWorldApplications: [
      'Connecting AI agents to GitHub repositories, issues, and metadata',
      'Fetching live, version-accurate framework documentation',
      'Exposing internal calculators, databases, or business actions cleanly',
      'Testing tool behavior directly via MCP Inspector before agent integration',
    ],
    projectConnection:
      'Connected directly to four uploaded projects: Day 3 Developer Documentation Assistant ("Day3 MCP7" using MCP Client), Day 3 GitHub Assistant (GitHub MCP node), Day 4 Food Ordering Assistant (Zomato MCP server node), and Day 4 Mathematical Calculation Service (n8n MCP Server "Calculator-Info" verified in MCP Inspector). These projects demonstrate tool discovery and invocation — not every optional MCP primitive such as custom Resources or Prompt templates.',
    trainingNotes: null,
    hasVerifiedConnection: true,
  },
  {
    id: 'multi-agent-systems',
    index: '09',
    title: 'Multi-Agent Systems',
    group: 'Agent Architecture',
    explanation:
      'A multi-agent system distributes a complex problem across multiple specialized AI agents, each given a focused role, system prompt, memory, and toolset. Rather than overloading one monolithic prompt with conflicting duties, teams of narrower agents can divide data extraction, planning, resource allocation, validation, and final synthesis. Workflows may run sequentially (passing outputs step by step like a pipeline) or in parallel (fanning independent tasks out simultaneously and merging results).',
    howItWorks: [
      'An initial request enters the orchestration pipeline and is handed to the first specialized agent.',
      'Each agent focuses solely on its assigned role (for example, extraction, scheduling, or checking clashes) using its own prompt, model, and tools.',
      'Structured outputs pass downstream as context into subsequent agents along with the original request.',
      'Validation or prediction agents inspect earlier plans for conflicts, missing data, or policy violations.',
      'A coordinator agent synthesizes the final human-readable output and flags risks requiring human approval.',
    ],
    keyComponents: [
      'Role specialization and scoped system prompts',
      'Sequential pipeline vs. parallel fan-out/merge topologies',
      'Inter-agent context passing and isolated or shared memory',
      'Conflict detection and risk-checking tools',
      'Human-in-the-loop review gates for high-impact decisions',
    ],
    practicalExample:
      'Building an examination timetable involves distinct concerns: extracting subjects and counts, assigning non-overlapping dates without Sundays or holidays, matching room capacities and invigilators, flagging seat shortfalls, and drafting a clean student notice.',
    realWorldApplications: [
      'Academic scheduling and resource-planning pipelines',
      'Software engineering workflows separating planning, coding, and review',
      'Enterprise research reports combining retrieval, synthesis, and fact-checking',
      'Operations automation where validation agents flag anomalies before approval',
    ],
    projectConnection:
      'Directly illustrated by the Day 4 CampusMind AI — Gemini Multi-Agent workflow, which chains five agents strictly sequentially (not in parallel): (1) Academic Data Agent (extracts subjects, students, rooms, teachers, dates; Anthropic model + Calculator 1), (2) Scheduling Agent (builds date timetable skipping Sundays/holidays; DeepSeek model + Day Finder), (3) Resource Agent (assigns rooms and invigilators; Anthropic model + Calculator 3), (4) Prediction Agent (checks clashes and capacity risks; Gemini model + Clash Checker), and (5) Coordinator Agent (compiles final report, human-review flags, and student notice; Gemini model + Calculator 5).',
    trainingNotes: null,
    hasVerifiedConnection: true,
  },
  {
    id: 'prompt-engineering',
    index: '10',
    title: 'Prompt Engineering',
    group: 'Evaluation & Craft',
    explanation:
      'Prompt engineering is the practice of structuring instructions, roles, context, constraints, and examples so an LLM consistently produces accurate, safe, and usable outputs. Well-crafted prompts act like clear engineering specifications: they tell the model what role to adopt, what evidence to rely on, what format to return, and what it must avoid.',
    howItWorks: [
      'Define the role and audience (for example, "You are a College Handbook Assistant").',
      'Supply clear task instructions and authoritative context (such as retrieved documents).',
      'Set explicit boundaries and fallback rules (for example, "Never invent data" or say clearly when information is missing).',
      'Specify the target output format (plain text, table, or JSON schema) and include few-shot examples when consistency matters.',
      'Test against edge cases and refine phrasing iteratively based on observed failure modes.',
    ],
    keyComponents: [
      'Role definition and system instructions',
      'Grounding context and explicit constraints',
      'Few-shot prompting (concrete input/output examples)',
      'Structured output formatting rules',
      'Iterative refinement from observed outputs',
    ],
    practicalExample:
      'Adding a single constraint such as "Reply in plain text only — no Markdown, tables, or symbols" or "Never invent data; if not found in retrieved context, clearly state that" dramatically improves reliability for downstream UI display and grounded Q&A.',
    codeSnippet: {
      label: 'Structured system prompt pattern',
      content: `Role: You are an academic handbook assistant.
Context: Use only passages returned by the vector store tool.
Constraints: If information is missing, state that explicitly. Do not invent rules.
Output: Return a clear, concise answer with course code and credits.`,
    },
    realWorldApplications: [
      'Grounding RAG assistants against hallucinations',
      'Assigning distinct responsibilities across multi-agent nodes',
      'Extracting consistent JSON fields from unstructured text',
      'Enforcing tone, safety, and formatting constraints in user-facing apps',
    ],
    projectConnection:
      'Visible in the node inspections from your Day 3 and Day 4 recordings: the College Handbook RAG agent enforces strict reliance on vector-store context with a fallback rule, and every CampusMind AI agent carries a dedicated role prompt (including Coordinator instructions for plain-text output and Academic Data instructions not to invent data).',
    trainingNotes: null,
    hasVerifiedConnection: true,
  },
  {
    id: 'prompt-evaluation',
    index: '11',
    title: 'Prompt Evaluation',
    group: 'Evaluation & Craft',
    explanation:
      'Prompt evaluation is the systematic testing of prompts, models, and agent workflows against curated test cases to measure accuracy, relevance, consistency, and hallucination rates before and after changes. While prompt evaluation runs structured test suites offline (including regression testing when a prompt or model changes), model monitoring and observability (such as Langfuse) track live production traces, latencies, token costs, and failure patterns over time.',
    howItWorks: [
      'Assemble a representative test dataset covering normal queries, edge cases, and questions the model should decline.',
      'Define clear evaluation criteria or assertions (exact match, required facts, JSON validity, or rubric scoring).',
      'Run the prompt or workflow across every test case automatically.',
      'Compare outputs across model versions or prompt edits to catch regressions early.',
      'Pair offline evaluation with live tracing and observability to capture real-world edge cases back into the test suite.',
    ],
    keyComponents: [
      'Accuracy, relevance, and groundedness (hallucination checks)',
      'Consistency and output-format validation',
      'Curated test datasets and regression suites',
      'Promptfoo (open-source CLI/declarative prompt and model evaluation)',
      'Langfuse (LLM tracing, prompt management, and production observability)',
    ],
    practicalExample:
      'A Promptfoo configuration compares two prompt revisions across a set of expected queries to verify whether groundedness improves without breaking JSON formatting or increasing token spend.',
    codeSnippet: {
      label: 'Illustrative Promptfoo test case',
      content: `prompts:
  - "Answer using only the provided notes: {{question}}"
providers:
  - google:gemini-2.5-flash
tests:
  - vars:
      question: "What does A in ACID stand for?"
    assert:
      - type: icontains
        value: "Atomicity"`,
    },
    realWorldApplications: [
      'Regression testing before upgrading models or editing system prompts',
      'Measuring hallucination rates in RAG assistants',
      'Comparing cost, latency, and quality across multiple LLM providers',
      'Auditing live agent tool calls and token usage with observability tools',
    ],
    projectConnection:
      'Included as a core engineering concept in this journal. No Promptfoo or Langfuse evaluation experiment has been attached or claimed in your uploaded repositories or screenshots yet — share results when available to link them here.',
    trainingNotes: null,
    hasVerifiedConnection: false,
  },
  {
    id: 'local-ai-ollama',
    index: '12',
    title: 'Local AI with Ollama',
    group: 'Infrastructure',
    explanation:
      'Ollama is a lightweight runtime that simplifies downloading, storing, and running open-weight Large Language Models directly on local hardware. Unlike cloud-based AI APIs (which run on remote vendor servers and incur per-token billing while sending prompts over the internet), local inference keeps prompts and data on your machine at the trade-off of being bounded by local RAM, CPU/GPU speed, and smaller model sizes.',
    howItWorks: [
      'Ollama installs as a local background service and exposes a local HTTP API (by default at http://localhost:11434).',
      'Running a pull command downloads a quantized open-weight model file into local disk storage.',
      'When a prompt arrives via CLI or API, Ollama loads the model weights into RAM (or GPU VRAM) and executes inference locally.',
      'Orchestration tools such as n8n connect to the local Ollama endpoint as a chat model provider with no external API key required.',
    ],
    keyComponents: [
      'Local model downloads and quantized weight storage',
      'Local CPU/GPU inference vs. cloud API inference',
      'RAM and memory-bandwidth constraints (determining runnable model sizes)',
      'Local HTTP API server (http://localhost:11434)',
      'Privacy, offline capability, and zero per-token API cost',
    ],
    practicalExample:
      'Pulling and calling a compact model like Qwen2.5 0.5B locally lets you test prompts offline or wire an n8n Ollama Chat Model node directly to the local service without incurring cloud token charges.',
    codeSnippet: {
      label: 'Local Ollama CLI & API check',
      content: `ollama pull qwen2.5:0.5b
ollama run qwen2.5:0.5b
# Local API endpoint
http://localhost:11434`,
    },
    realWorldApplications: [
      'Offline development, prototyping, and learning without API spend',
      'Privacy-sensitive document summarization on local machines',
      'Lightweight classification, routing, or structured drafting tasks',
      'Hybrid setups combining small local models with cloud models for complex steps',
    ],
    projectConnection:
      'Mapped to your confirmed local setup: Windows laptop with 16 GB RAM running Ollama, the Qwen2.5 0.5B model, and the local Ollama API at http://localhost:11434. None of the uploaded n8n cloud screenshots show an active Ollama node yet.',
    trainingNotes: null,
    hasVerifiedConnection: true,
  },
];
