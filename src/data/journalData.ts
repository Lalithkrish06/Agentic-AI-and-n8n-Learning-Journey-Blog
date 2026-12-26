export interface ProjectImage {
  id: string;
  src: string;
  filename: string;
  title: string;
  caption: string;
  kind: 'Workflow Screenshot' | 'Interface Screenshot' | 'Execution Capture';
}

export interface ProjectVideo {
  id: string;
  src: string;
  filename: string;
  title: string;
  description: string;
  mimeType: 'video/mp4' | 'video/webm';
  poster?: string;
}

export interface ProjectRepository {
  id: string;
  day: 1 | 2 | 3 | 4;
  title: string;
  repoSlug: string;
  url: string;
  description: string | null;
  tags: string[];
  images: ProjectImage[];
  videos: ProjectVideo[];
  needsClarification?: string;
}

export interface DayWorkflowSequence {
  label?: string;
  flow: string;
}

export interface DayAgentRole {
  name: string;
  model: string;
  description: string;
}

export interface DayImplementation {
  repoId: string;
  title: string;
  summary: string;
  workflowSequences?: DayWorkflowSequence[];
  details?: string[];
  agents?: DayAgentRole[];
  closingNote?: string;
}

export interface DayEntry {
  day: 1 | 2 | 3 | 4;
  numeral: string;
  label: string;
  title: string;
  themeLine: string;
  introduction: string | null;
  overviewParagraphs: string[];
  topics: string[];
  implementations: DayImplementation[];
  outcomes: string[];
  articleNotes: string | null;
  status: 'pending' | 'published';
}

export interface TechnicalInsight {
  id: string;
  index: string;
  title: string;
  group: string;
  summary: string | null;
  trainingNotes: string | null;
  relatedReference: string | null;
}

export interface ArchitectureBlueprint {
  id: string;
  figureNumber: string;
  category: 'n8n' | 'MCP' | 'RAG' | 'Multi-Agent' | 'Projects';
  title: string;
  subtitle: string;
  dayScope: string;
  caption: string;
  imageSrc: string;
  sourceLabel: string;
  repoTitle: string;
}

export type TechnologyStatus = 'verified' | 'to-confirm';

export type TechnologyIconKey =
  | 'workflow'
  | 'plug'
  | 'layers'
  | 'github'
  | 'sparkles'
  | 'bot'
  | 'cpu'
  | 'database'
  | 'globe'
  | 'terminal'
  | 'wrench'
  | 'clipboard'
  | 'activity'
  | 'webhook'
  | 'code'
  | 'file-code';

export interface TechnologyItem {
  id: string;
  name: string;
  category: string;
  description: string;
  status: TechnologyStatus;
  iconKey: TechnologyIconKey;
  evidence: string;
  trainingDays: string;
  projectIds?: string[];
  projectConnectionLabel?: string;
}

export interface LearningSlot {
  index: string;
  title: string;
  body: string | null;
}

export const AUTHOR_PROFILE = {
  name: 'Lalith Krish',
  department: 'Department of Artificial Intelligence and Data Science',
  college: 'Velalar College of Engineering and Technology (VCET)',
  role: 'B.Tech AI & Data Science Student',
  focus: 'AI Engineering | Agentic AI | n8n | RAG | MCP | Multi-Agent Systems',
  bio: 'Interested in building intelligent applications using AI engineering, agentic systems, workflow automation, and emerging AI technologies.',
  portfolioUrl: 'https://lalithkrish.dev/',
  portfolioRepoUrl: 'https://github.com/Lalithkrish06/lalithkportfolio',
  githubUrl: 'https://github.com/Lalithkrish06',
  linkedinUrl: 'https://www.linkedin.com/in/lalithkrish-data/',
  profileImage: '/assets/aistudio/IMG-20261010-WA0012.jpg_a3e81551.jpeg',
};

export const HERO_IMAGE_PATH = '/src/assets/images/hero_agent_architecture_1798258111828.jpg';

export const PROJECT_REPOSITORIES: ProjectRepository[] = [
  {
    id: 'day1-repo1',
    day: 1,
    title: 'Agentic AI and n8n Learning Journey — Day 1',
    repoSlug: 'Agentic-AI-and-n8n-Learning-Journey-Day1',
    url: 'https://github.com/Lalithkrish06/Agentic-AI-and-n8n-Learning-Journey-Day1',
    description:
      'Includes the Day 1 Email Send Workflow built in n8n using a manual execution trigger connected to a Gmail Send a message node.',
    tags: ['Agentic AI', 'n8n', 'Gmail'],
    images: [
      {
        id: 'd1-img-1',
        src: '/assets/aistudio/Screenshot_2026-12-23_222838_88d6f835.png',
        filename: 'Screenshot_2026-12-23_222838_88d6f835.png',
        title: 'Day1 Email Send Workflow',
        caption:
          'n8n editor canvas showing the manual trigger ("When clicking Execute workflow") connected to the Gmail "Send a message" node.',
        kind: 'Workflow Screenshot',
      },
    ],
    videos: [
      {
        id: 'd1-vid-1',
        src: '/assets/aistudio/Day1_Email_Send_Workflow_b91699cc.mp4',
        filename: 'Day1_Email_Send_Workflow_b91699cc.mp4',
        title: 'Day 1 Email Send Workflow — Execution & Gmail Delivery',
        description:
          'Screen recording showing workflow execution in n8n (761ms, SENT label returned) followed by the delivered "Introduction from Lalith" message in Gmail.',
        mimeType: 'video/mp4',
        poster: '/assets/aistudio/Screenshot_2026-12-23_222838_88d6f835.png',
      },
    ],
  },
  {
    id: 'day2-repo1',
    day: 2,
    title: 'AI Course Assistant — n8n RAG — Day 2',
    repoSlug: 'AI-Course-Assistant-n8n-RAG-Day2',
    url: 'https://github.com/Lalithkrish06/AI-Course-Assistant-n8n-RAG-Day2',
    description:
      'n8n RAG workflow combining a study-material upload form, data loader, embeddings node, chat memory, Google Gemini chat model, and Query Data Tool.',
    tags: ['n8n', 'RAG', 'Google Gemini'],
    images: [
      {
        id: 'd2-img-1',
        src: '/assets/aistudio/Screenshot_2026-12-23_230039_519de7cb.png',
        filename: 'Screenshot_2026-12-23_230039_519de7cb.png',
        title: 'Day2 AI Course Assistant — Full Canvas',
        caption:
          'Full n8n workflow canvas linking document ingestion ("Upload your file here" → "Insert Data to Store") with the RAG chat agent ("Google Gemini", "Chat Memory", "Query Data Tool").',
        kind: 'Workflow Screenshot',
      },
      {
        id: 'd2-img-2',
        src: '/assets/aistudio/Screenshot_2026-12-23_230145_09b14557.png',
        filename: 'Screenshot_2026-12-23_230145_09b14557.png',
        title: 'Study Materials Upload Form Interface',
        caption:
          'Hosted n8n form UI ("Upload study materials") allowing course files to be uploaded together into the vector store.',
        kind: 'Interface Screenshot',
      },
      {
        id: 'd2-img-3',
        src: '/assets/aistudio/Screenshot_2026-12-23_230241_c4823a0c.png',
        filename: 'Screenshot_2026-12-23_230241_c4823a0c.png',
        title: 'Ingestion Branch Execution Capture',
        caption:
          'Successful execution of the ingestion branch showing 1 item uploaded and 2 items processed through Insert Data to Store, Default Data Loader, and Embeddings.',
        kind: 'Execution Capture',
      },
      {
        id: 'd2-img-4',
        src: '/assets/aistudio/Screenshot_2026-12-23_231042_798e9ff8.png',
        filename: 'Screenshot_2026-12-23_231042_798e9ff8.png',
        title: 'Day2 AI Course Assistant — Editor with Chat & Logs',
        caption:
          'Full workflow view with the n8n interactive Chat and Logs panel open below the editor canvas.',
        kind: 'Interface Screenshot',
      },
    ],
    videos: [
      {
        id: 'd2-vid-1',
        src: '/assets/aistudio/Day2_AI_Course_Assistant_53c91e8e.mp4',
        filename: 'Day2_AI_Course_Assistant_53c91e8e.mp4',
        title: 'Day 2 AI Course Assistant — Study File Upload & RAG Q&A',
        description:
          'Screen recording showing uploading dbms_course_info.txt and dbms_study_notes.txt via the n8n form, running vector ingestion, and querying the Gemini RAG agent ("summarize the unit 4", "what is dbms").',
        mimeType: 'video/mp4',
        poster: '/assets/aistudio/Screenshot_2026-12-23_230039_519de7cb.png',
      },
    ],
  },
  {
    id: 'day3-repo1',
    day: 3,
    title: 'Intelligent College Knowledge and Academic Assistant',
    repoSlug: 'Intelligent-College-Knowledge-and-Academic-Assistant-n8n-AgenticAI-Day3',
    url: 'https://github.com/Lalithkrish06/Intelligent-College-Knowledge-and-Academic-Assistant-n8n-AgenticAI-Day3',
    description:
      'Two-part n8n RAG pipeline separating PDF college handbook ingestion into a Simple Vector Store from the Gemini-powered retrieval agent.',
    tags: ['n8n', 'Agentic AI', 'RAG', 'Google Gemini', 'Vector Store'],
    images: [
      {
        id: 'd3-r1-img-1',
        src: '/assets/aistudio/Screenshot_2026-12-24_185851_0c77eda9.png',
        filename: 'Screenshot_2026-12-24_185851_0c77eda9.png',
        title: 'Day3 College Handbook — Knowledge Ingestion',
        caption:
          'Ingestion workflow using "On form submission" → "Extract from File (Extract From PDF)" → "Simple Vector Store" with Google Embeddings and Default Data Loader.',
        kind: 'Workflow Screenshot',
      },
      {
        id: 'd3-r1-img-2',
        src: '/assets/aistudio/Screenshot_2026-12-24_185801_b99aef07.png',
        filename: 'Screenshot_2026-12-24_185801_b99aef07.png',
        title: 'Day3 RAG-Retrieve Workflow',
        caption:
          'Retrieval agent workflow connecting chat input to AI Agent1 with Google Gemini, Simple Memory, and the "college_HandBook" vector store tool.',
        kind: 'Workflow Screenshot',
      },
    ],
    videos: [
      {
        id: 'd3-r1-vid-1',
        src: '/assets/aistudio/Intelligent_College_Knowledge_and_Academic_Assistant__2__d017dfbd.mp4',
        filename: 'Intelligent_College_Knowledge_and_Academic_Assistant__2__d017dfbd.mp4',
        title: 'Intelligent College Knowledge Assistant — PDF Ingestion & RAG Retrieval',
        description:
          'Screen recording showing uploading AIDS_R2022_Batch_2023-2027.pdf (245 pages) into Simple Vector Store (630 embedded chunks), then querying the RAG agent for "i want sem5 curriculum" and "Sem 7 courses".',
        mimeType: 'video/mp4',
        poster: '/assets/aistudio/Screenshot_2026-12-24_185801_b99aef07.png',
      },
    ],
  },
  {
    id: 'day3-repo2',
    day: 3,
    title: 'Student Research AI Agent',
    repoSlug: 'n8n-Student-Research-AI-Agent-Day_3',
    url: 'https://github.com/Lalithkrish06/n8n-Student-Research-AI-Agent-Day_3',
    description:
      'n8n AI Agent triggered via chat using Google Gemini, Simple Memory, and an HTTP Request tool configured with a GET request endpoint.',
    tags: ['n8n', 'AI Agent', 'Google Gemini', 'HTTP API'],
    images: [
      {
        id: 'd3-r2-img-1',
        src: '/assets/aistudio/Screenshot_2026-12-24_181825_891e8e89.png',
        filename: 'Screenshot_2026-12-24_181825_891e8e89.png',
        title: 'Day 3 Student Research Assistants — Canvas View',
        caption:
          'Clean workflow view showing the Student Research Assistant Chat trigger, AI Agent, Google Gemini model, Simple Memory, and HTTP Request GET tool.',
        kind: 'Workflow Screenshot',
      },
      {
        id: 'd3-r2-img-2',
        src: '/assets/aistudio/Screenshot_2026-12-24_182701_68f0d9be.png',
        filename: 'Screenshot_2026-12-24_182701_68f0d9be.png',
        title: 'Day 3 Student Research Assistants — Chat & Logs View',
        caption:
          'Editor workspace with the interactive chat input and execution logs drawer open below the Student Research Assistant workflow.',
        kind: 'Interface Screenshot',
      },
    ],
    videos: [
      {
        id: 'd3-r2-vid-1',
        src: '/assets/aistudio/Student-Research-AI-Agent_f43c29af.mp4',
        filename: 'Student-Research-AI-Agent_f43c29af.mp4',
        title: 'Student Research AI Agent — Live Chat & Node Inspection',
        description:
          'Screen recording demonstrating the chat-triggered Student Research Assistant answering "What Mean BY FDE" with execution logs, Google Gemini chat model settings, and Simple Memory history.',
        mimeType: 'video/mp4',
        poster: '/assets/aistudio/Screenshot_2026-12-24_182701_68f0d9be.png',
      },
    ],
  },
  {
    id: 'day3-repo3',
    day: 3,
    title: 'AI-Powered Developer Documentation Assistant using MCP',
    repoSlug: 'AI-Powered-Developer-Documentation-Assistant-MCP-D3',
    url: 'https://github.com/Lalithkrish06/AI-Powered-Developer-Documentation-Assistant-MCP-D3',
    description:
      'n8n AI Agent workflow ("Day3 MCP7") connecting MCP Chat, DeepSeek Chat Model, Simple Memory, and an MCP Client tool node to retrieve developer documentation.',
    tags: ['n8n', 'MCP', 'DeepSeek'],
    images: [
      {
        id: 'd3-r3-img-1',
        src: '/assets/aistudio/Screenshot_2026-12-25_182434_4f060c0d.png',
        filename: 'Screenshot_2026-12-25_182434_4f060c0d.png',
        title: 'Day3 MCP7 — MCP Client Workflow',
        caption:
          'n8n canvas titled "Day3 MCP7" connecting MCP Chat to an AI Agent with DeepSeek Chat Model, Simple Memory, and an MCP Client tool.',
        kind: 'Workflow Screenshot',
      },
    ],
    videos: [
      {
        id: 'd3-r3-vid-1',
        src: '/assets/aistudio/AI-Powered_Developer_Documentation_Assistant_ec5f51d8.mp4',
        filename: 'AI-Powered_Developer_Documentation_Assistant_ec5f51d8.mp4',
        title: 'Developer Documentation Assistant (MCP) — Next.js App Router Demo',
        description:
          'Screen recording of "Day3 MCP7" handling "Explain the Next.Js App Router With Example" using DeepSeek Chat Model and 3 MCP Client calls to return structured documentation and code examples.',
        mimeType: 'video/mp4',
        poster: '/assets/aistudio/Screenshot_2026-12-25_182434_4f060c0d.png',
      },
    ],
  },
  {
    id: 'day3-repo4',
    day: 3,
    title: 'AI-Powered GitHub Assistant using MCP',
    repoSlug: 'AI-Powered-GitHub-Assistant-Using-MCP-Day3',
    url: 'https://github.com/Lalithkrish06/AI-Powered-GitHub-Assistant-Using-MCP-Day3',
    description:
      'n8n workflow ("n8n-MCP Github Demo") linking MCP Chat to an AI Agent powered by DeepSeek Chat Model, Simple Memory, and a GitHub MCP tool.',
    tags: ['n8n', 'MCP', 'GitHub', 'DeepSeek'],
    images: [
      {
        id: 'd3-r4-img-1',
        src: '/assets/aistudio/Screenshot_2026-12-25_181536_cc47f832.png',
        filename: 'Screenshot_2026-12-25_181536_cc47f832.png',
        title: 'n8n-MCP GitHub Demo Workflow',
        caption:
          'Editor view of "n8n-MCP Github Demo" showing MCP Chat, AI Agent, DeepSeek Chat Model, Simple Memory, and the GitHub MCP tool node.',
        kind: 'Workflow Screenshot',
      },
    ],
    videos: [
      {
        id: 'd3-r4-vid-1',
        src: '/assets/aistudio/n8n-MCP_Github_Demo_bc14a062.mp4',
        filename: 'n8n-MCP_Github_Demo_bc14a062.mp4',
        title: 'n8n-MCP GitHub Demo — Profile Repo Audit',
        description:
          'Screen recording demonstrating querying "How many repo in my profile and then describe it" via DeepSeek Chat Model and GitHub MCP tool calls, returning repository count, themes, and suggestions.',
        mimeType: 'video/mp4',
        poster: '/assets/aistudio/Screenshot_2026-12-25_181536_cc47f832.png',
      },
    ],
  },
  {
    id: 'day4-repo1',
    day: 4,
    title: 'AI-Powered Food Ordering Assistant using MCP',
    repoSlug: 'AI-Powered-Food-Ordering-Assistant-MCP-D4',
    url: 'https://github.com/Lalithkrish06/AI-Powered-Food-Ordering-Assistant-MCP-D4',
    description:
      'n8n workflow ("Day4 Zomato MCP Server") connecting MCP Chat to an AI Agent using DeepSeek Chat Model, Simple Memory, and a Zomato MCP tool.',
    tags: ['n8n', 'MCP', 'DeepSeek'],
    images: [
      {
        id: 'd4-r1-img-1',
        src: '/assets/aistudio/Screenshot_2026-12-25_183220_ef9129c6.png',
        filename: 'Screenshot_2026-12-25_183220_ef9129c6.png',
        title: 'Day4 Zomato MCP Server Workflow',
        caption:
          'n8n workflow canvas showing MCP Chat connected to an AI Agent equipped with DeepSeek Chat Model, Simple Memory, and the Zomato MCP tool.',
        kind: 'Workflow Screenshot',
      },
    ],
    videos: [],
  },
  {
    id: 'day4-repo2',
    day: 4,
    title: 'Intelligent Multi-Agent Examination Management System',
    repoSlug: 'Intelligent-Multi-Agent-Examination-Management-System-D4',
    url: 'https://github.com/Lalithkrish06/Intelligent-Multi-Agent-Examination-Management-System-D4',
    description:
      'Multi-agent n8n workflow ("Day4 CampusMind AI - Gemini Multi-Agent") chaining Academic Data, Scheduling, Resource, Prediction, and Coordinator agents with Anthropic, DeepSeek, and Gemini models.',
    tags: ['n8n', 'Multi-Agent', 'Google Gemini', 'Claude', 'DeepSeek'],
    images: [
      {
        id: 'd4-r2-img-1',
        src: '/assets/aistudio/Screenshot_2026-12-25_184205_dc8e6890.png',
        filename: 'Screenshot_2026-12-25_184205_dc8e6890.png',
        title: 'Day4 CampusMind AI — Multi-Agent Pipeline',
        caption:
          'Five-stage multi-agent chain in n8n (Academic Data, Scheduling, Resource, Prediction, and Coordinator agents) using Anthropic, DeepSeek, and Google Gemini chat models with dedicated memory and tools (Calculator, Day Finder, Clash Checker).',
        kind: 'Workflow Screenshot',
      },
    ],
    videos: [
      {
        id: 'd4-r2-vid-1',
        src: '/assets/aistudio/Day4_CampusMind_AI_-_Gemini_Multi-Agent_d3125e89.mp4',
        filename: 'Day4_CampusMind_AI_-_Gemini_Multi-Agent_d3125e89.mp4',
        title: 'CampusMind AI — Multi-Agent Examination Timetable Generation',
        description:
          'Screen recording running the 5-agent n8n chain (Academic Data, Scheduling, Resource, Prediction, and Coordinator agents) to generate an exam timetable with rooms, invigilators, risk notes, and a student notice.',
        mimeType: 'video/mp4',
        poster: '/assets/aistudio/Screenshot_2026-12-25_184205_dc8e6890.png',
      },
    ],
  },
  {
    id: 'day4-repo3',
    day: 4,
    title: 'Mathematical Calculation Service using n8n and MCP',
    repoSlug: 'Mathematical-Calculation-Service-Using-n8n-and-MCP-D4',
    url: 'https://github.com/Lalithkrish06/Mathematical-Calculation-Service-Using-n8n-and-MCP-D4',
    description:
      'n8n MCP Server workflow ("Day4 MCP Server - Calculator Info") exposing a Calculator tool verified live in MCP Inspector over Streamable HTTP.',
    tags: ['n8n', 'MCP', 'MCP Inspector'],
    images: [
      {
        id: 'd4-r3-img-1',
        src: '/assets/aistudio/Screenshot_2026-12-24_102950_0212ea3b.png',
        filename: 'Screenshot_2026-12-24_102950_0212ea3b.png',
        title: 'MCP Inspector — Calculator-Info Verification',
        caption:
          'MCP Inspector connected to "Calculator-Info" displaying the Calculator tool, result output (4), and three successful TOOLS/CALL message logs (669ms, 307ms, 299ms).',
        kind: 'Interface Screenshot',
      },
    ],
    videos: [
      {
        id: 'd4-r3-vid-1',
        src: '/assets/aistudio/Day4_MCP_Server_-_Calculator_Info_d62f0e2c.mp4',
        filename: 'Day4_MCP_Server_-_Calculator_Info_d62f0e2c.mp4',
        title: 'Day 4 MCP Server — Calculator-Info Live Verification',
        description:
          'Screen recording of "Day4 MCP Server - Calculator Info" connected to MCP Inspector over Streamable HTTP, executing the Calculator tool with input "3+3" and returning "6" (1245ms, OK).',
        mimeType: 'video/mp4',
        poster: '/assets/aistudio/Screenshot_2026-12-24_102950_0212ea3b.png',
      },
    ],
  },
];

export const DAY_ENTRIES: DayEntry[] = [
  {
    day: 1,
    numeral: '01',
    label: 'Day One',
    title: 'Agentic AI and n8n Learning Journey',
    themeLine:
      'Foundations of Agentic AI and workflow automation in n8n, demonstrated with a working Gmail send workflow.',
    introduction:
      'The first day introduced the foundations of Agentic AI and workflow automation using n8n, establishing how trigger nodes, service nodes, and credentials connect into reliable automated processes.',
    overviewParagraphs: [
      'The first day introduced the foundations of Agentic AI and workflow automation using n8n. The session framed how modern AI engineering moves beyond standalone prompts toward structured workflows where triggers, service integrations, and conditional logic carry out repeatable tasks.',
      'Hands-on practice focused on understanding the n8n editor canvas, configuring nodes and execution flows, authenticating an external service, and verifying end-to-end delivery through a working email automation workflow.',
    ],
    topics: [
      'Foundations of Agentic AI and how automated workflows support intelligent systems',
      'Overview of the n8n visual workflow canvas, editor tabs, and execution logs',
      'Trigger nodes versus action nodes in event-driven and manual automation',
      'Configuring manual execution triggers to test workflow behavior safely',
      'Connecting external services through authenticated node credentials (Gmail)',
      'Structuring node parameters such as recipient, subject line, and message body',
      'Verifying workflow output payloads and confirming external delivery status',
    ],
    implementations: [
      {
        repoId: 'day1-repo1',
        title: 'Day 1 Email Send Workflow',
        summary:
          'A foundational two-node n8n workflow built to validate trigger execution, authenticated Gmail integration, and real message delivery confirmation.',
        workflowSequences: [
          {
            label: 'Execution Flow',
            flow: 'Manual Trigger → Gmail',
          },
        ],
        details: [
          'Triggered directly from the n8n canvas using the manual trigger node ("When clicking Execute workflow")',
          'Connected directly to the Gmail "Send a message" action node with authenticated credentials',
          'Configured with a structured introductory message using the subject "Introduction from Lalith"',
          'Executed successfully in n8n with a 761ms runtime and a returned SENT status label',
          'Confirmed delivery inside Gmail, validating the full path from workflow trigger to external inbox',
        ],
        closingNote:
          'This initial workflow provided a clean baseline for understanding how individual n8n nodes exchange structured JSON items and report execution status before moving into AI-powered pipelines.',
      },
    ],
    outcomes: [
      'Gained a clear foundation in how workflow automation bridges triggers, logic, and external services',
      'Learned to navigate the n8n editor, execute manual workflows, and inspect execution logs',
      'Understood how trigger nodes initiate downstream action nodes and pass structured payloads',
      'Configured and verified an authenticated Gmail integration end-to-end',
      'Built confidence in validating workflow outputs against real external results before layering AI components',
    ],
    articleNotes: null,
    status: 'published',
  },
  {
    day: 2,
    numeral: '02',
    label: 'Day Two',
    title: 'n8n and Retrieval-Augmented Generation',
    themeLine:
      'Grounding language models in custom study materials through document ingestion, vector embeddings, and RAG querying in n8n.',
    introduction:
      'Day Two progressed from basic automation into Retrieval-Augmented Generation (RAG), building an AI Course Assistant in n8n capable of ingesting study documents and answering questions grounded in retrieved content.',
    overviewParagraphs: [
      'The second day moved beyond deterministic automation to introduce Retrieval-Augmented Generation (RAG) inside n8n. Rather than relying solely on a language model’s pre-trained weights, RAG pairs generation with retrieval so responses draw directly from uploaded domain documents.',
      'The session broke the RAG architecture into two coordinated pipelines: an ingestion branch that loads, splits, embeds, and stores source documents, and a retrieval branch where an AI Agent queries that store to answer user prompts.',
      'By separating document preparation from live conversation, the workflow demonstrated how knowledge bases can be updated without retraining the underlying language model.',
    ],
    topics: [
      'Limitations of standalone LLMs when answering course-specific or private questions',
      'Core concepts of Retrieval-Augmented Generation (RAG) and grounded generation',
      'Building hosted upload interfaces in n8n using Form Trigger nodes',
      'Loading and preparing plain-text study files with the Default Data Loader',
      'Generating numerical vector embeddings to capture semantic meaning',
      'Storing and querying embedded document chunks in a vector store',
      'Connecting a Query Data Tool to an n8n AI Agent node',
      'Managing multi-turn conversational context using Chat Memory',
      'Using Google Gemini as the reasoning model to synthesize retrieved passages into clear answers',
    ],
    implementations: [
      {
        repoId: 'day2-repo1',
        title: 'AI Course Assistant — n8n RAG',
        summary:
          'A complete n8n RAG workflow that accepts uploaded study notes through a form UI, indexes them as vector embeddings, and enables grounded Q&A through a Google Gemini–powered chat agent.',
        workflowSequences: [
          {
            label: 'End-to-End RAG Pipeline',
            flow: 'Document Upload → Text Extraction → Embeddings → Vector Storage → Retrieval → AI Agent → Response',
          },
        ],
        details: [
          'Document Upload Form ("Upload your file here"): hosted n8n form UI accepting course materials such as dbms_course_info.txt and dbms_study_notes.txt',
          'Default Data Loader & Insert Data to Store: parses uploaded documents into structured items for indexing (verified run processed 1 upload into 2 stored items)',
          'Embeddings Node: converts extracted text chunks into dense vector representations for semantic similarity lookup',
          'Query Data Tool: exposes the indexed store to the agent so it can fetch relevant passages on demand',
          'Google Gemini Chat Model & Chat Memory: synthesizes retrieved excerpts into coherent answers while retaining conversational context',
          'Interactive Testing: verified through the n8n Chat and Logs panel with course queries such as "summarize the unit 4" and "what is dbms"',
        ],
        closingNote:
          'Inspecting both the ingestion branch output and the live agent chat logs clarified how retrieval quality directly shapes the accuracy and relevance of the generated response.',
      },
    ],
    outcomes: [
      'Understood why RAG improves factual grounding for domain-specific assistants without model retraining',
      'Learned the complete ingestion lifecycle: upload, text loading, embedding generation, and vector storage',
      'Built a working retrieval-enabled AI Agent combining Google Gemini, Chat Memory, and a Query Data Tool',
      'Gained practical experience debugging n8n AI workflows through execution captures and chat logs',
      'Established a reusable blueprint for knowledge-based academic and documentation assistants',
    ],
    articleNotes: null,
    status: 'published',
  },
  {
    day: 3,
    numeral: '03',
    label: 'Day Three',
    title: 'AI Agents and Model Context Protocol',
    themeLine:
      'Tool-augmented AI agents, PDF handbook RAG pipelines, HTTP research APIs, and Model Context Protocol (MCP) integrations across four projects.',
    introduction:
      'Day Three expanded into tool-augmented AI Agents and the Model Context Protocol (MCP), covering four hands-on workflows spanning PDF RAG retrieval, HTTP API lookup, developer documentation access, and GitHub repository inspection.',
    overviewParagraphs: [
      'The third day bridged knowledge-grounded assistants and external tool execution. While RAG supplies relevant context from static documents, modern AI Agents also need standardized ways to query live APIs, inspect developer documentation, and interact with external platforms.',
      'A central focus was separating ingestion from retrieval in larger document pipelines, alongside comparing direct HTTP Request tool nodes against standardized Model Context Protocol (MCP) integrations.',
      'Across four documented workflows, the day demonstrated how different LLM providers—including Google Gemini and DeepSeek—can orchestrate memory, vector retrieval, HTTP tools, and MCP client calls within n8n.',
    ],
    topics: [
      'AI Agent architecture: reasoning model, memory, and callable tools working in a loop',
      'Decoupling document ingestion workflows from live RAG retrieval workflows',
      'Extracting text from multi-page PDF documents using Extract from File (Extract From PDF)',
      'Managing persistent session context with Simple Memory',
      'Indexing larger academic handbooks inside Simple Vector Store with Google Embeddings',
      'Equipping AI Agents with external HTTP Request tools using GET endpoints',
      'Fundamentals of the Model Context Protocol (MCP) for standardized AI-to-tool communication',
      'Using an MCP Client tool node inside n8n to invoke external documentation servers',
      'Connecting an AI Agent to GitHub via MCP to query live repository metadata',
      'Comparing Google Gemini and DeepSeek chat models across tool-calling tasks',
    ],
    implementations: [
      {
        repoId: 'day3-repo1',
        title: 'Intelligent College Knowledge and Academic Assistant',
        summary:
          'A two-workflow n8n RAG architecture separating multi-page PDF curriculum handbook ingestion from the live Gemini-powered academic retrieval agent.',
        workflowSequences: [
          {
            label: 'Workflow 1 — Knowledge Ingestion',
            flow: 'Form Trigger → PDF Extraction → Simple Vector Store',
          },
          {
            label: 'Workflow 2 — RAG Retrieval',
            flow: 'Chat Trigger → AI Agent → Retrieved Knowledge → Generated Response',
          },
        ],
        details: [
          'Ingestion workflow processes uploaded PDF handbooks (demonstrated with AIDS_R2022_Batch_2023-2027.pdf, 245 pages)',
          'Combines Extract From PDF, Default Data Loader, and Google Embeddings to populate Simple Vector Store (630 embedded chunks in the recorded run)',
          'Retrieval workflow links Chat Trigger to AI Agent1 with Google Gemini, Simple Memory, and the "college_HandBook" vector store tool',
          'Verified with curriculum queries including "i want sem5 curriculum" and "Sem 7 courses"',
        ],
        closingNote:
          'Splitting ingestion from retrieval keeps heavy PDF processing isolated so students can query the handbook rapidly without re-uploading or re-embedding the file.',
      },
      {
        repoId: 'day3-repo2',
        title: 'Student Research AI Agent',
        summary:
          'A chat-triggered n8n AI Agent equipped with Simple Memory and an HTTP Request tool configured with a GET endpoint to support student research queries.',
        workflowSequences: [
          {
            label: 'Agent Tool Loop',
            flow: 'Chat Trigger → AI Agent (Gemini + Simple Memory) ↔ HTTP Request (GET)',
          },
        ],
        details: [
          'Uses Google Gemini as the chat model paired with Simple Memory for conversational continuity',
          'Integrates an HTTP Request tool node configured for GET requests to retrieve external reference information',
          'Demonstrated live inside the n8n chat and execution logs interface (e.g., querying "What Mean BY FDE")',
          'Execution logs display model invocation, memory lookup, and response synthesis for debugging',
        ],
      },
      {
        repoId: 'day3-repo3',
        title: 'AI-Powered Developer Documentation Assistant using MCP',
        summary:
          'An n8n MCP Client workflow ("Day3 MCP7") pairing DeepSeek Chat Model and Simple Memory with an external documentation MCP tool to answer framework questions.',
        workflowSequences: [
          {
            label: 'MCP Client Flow',
            flow: 'MCP Chat → AI Agent (DeepSeek + Simple Memory) ↔ MCP Client Tool (Context7)',
          },
        ],
        details: [
          'Configured with MCP Chat trigger, AI Agent, DeepSeek Chat Model, Simple Memory, and an MCP Client tool node',
          'Demonstrated answering "Explain the Next.Js App Router With Example" using 3 recorded MCP Client tool calls',
          'Returned structured developer documentation and code examples informed by the retrieved context',
          'Note: scope is documented strictly to the recorded documentation-lookup workflow shown in the demo',
        ],
      },
      {
        repoId: 'day3-repo4',
        title: 'AI-Powered GitHub Assistant using MCP',
        summary:
          'An n8n workflow ("n8n-MCP Github Demo") connecting a DeepSeek-powered AI Agent to GitHub via an MCP tool to inspect profile repositories.',
        workflowSequences: [
          {
            label: 'GitHub MCP Flow',
            flow: 'MCP Chat → AI Agent (DeepSeek + Simple Memory) ↔ GitHub MCP Tool',
          },
        ],
        details: [
          'Pairs MCP Chat, AI Agent, DeepSeek Chat Model, and Simple Memory with a GitHub MCP tool node',
          'Recorded demo executed "How many repo in my profile and then describe it" via GitHub MCP tool calls',
          'Returned repository counts, project themes, and improvement suggestions grounded in live profile data',
          'Note: documented coverage reflects the repository listing and inspection actions captured in the demo rather than untested write operations',
        ],
      },
    ],
    outcomes: [
      'Learned how to separate large-scale PDF ingestion from low-latency RAG retrieval in dual-workflow architectures',
      'Built an AI Agent capable of invoking standard HTTP GET endpoints alongside conversational memory',
      'Understood the role of the Model Context Protocol (MCP) in standardizing external tool connections',
      'Connected n8n agents to both a documentation MCP client tool and a GitHub MCP tool across verified demo runs',
      'Observed practical differences between Google Gemini and DeepSeek chat models inside n8n agent canvases',
      'Developed disciplined verification habits using execution logs to trace each tool call and response payload',
    ],
    articleNotes: null,
    status: 'published',
  },
  {
    day: 4,
    numeral: '04',
    label: 'Day Four',
    title: 'MCP Services and Multi-Agent Systems',
    themeLine:
      'Production-oriented MCP integrations, custom MCP server verification in MCP Inspector, and a five-stage sequential multi-agent examination pipeline.',
    introduction:
      'The final day brought together external MCP service integration, building and testing a custom n8n MCP Server with MCP Inspector, and orchestrating a five-stage sequential multi-agent workflow for academic examination management.',
    overviewParagraphs: [
      'Day Four shifted focus from consuming single MCP tools to architecting broader service ecosystems and multi-agent pipelines. First, the training explored how authenticated third-party MCP servers can be connected safely with explicit user-confirmation instructions.',
      'Second, rather than only acting as an MCP client, n8n was configured as an MCP Server itself—exposing a callable tool over Streamable HTTP and verifying live tool invocation through the MCP Inspector utility.',
      'Finally, the training culminated in CampusMind AI: a five-agent sequential n8n pipeline combining Anthropic (Claude), DeepSeek, and Google Gemini models to produce structured examination timetables, resource plans, risk checks, and student notices.',
    ],
    topics: [
      'Integrating authenticated third-party MCP servers (OAuth2 configuration patterns)',
      'Designing human-in-the-loop safety instructions requiring confirmation before sensitive actions',
      'Turning an n8n workflow into an MCP Server using an MCP Server Trigger node',
      'Understanding Streamable HTTP transport endpoints for MCP tool discovery and invocation',
      'Testing and inspecting live MCP tool calls with MCP Inspector',
      'Reading TOOLS/CALL latency and response payload logs inside MCP Inspector',
      'Sequential multi-agent orchestration: passing structured outputs from one specialized agent to the next',
      'Assigning distinct LLM providers (Anthropic, DeepSeek, Google Gemini) across agent stages',
      'Attaching dedicated memory and specialized helper tools (Calculator, Day Finder, Clash Checker)',
      'Synthesizing multi-step agent outputs into actionable schedules, risk notes, and communications',
    ],
    implementations: [
      {
        repoId: 'day4-repo1',
        title: 'AI-Powered Food Ordering Assistant using MCP',
        summary:
          'An n8n MCP Chat workflow ("Day4 Zomato MCP Server") connecting a DeepSeek-powered AI Agent and Simple Memory to a Zomato MCP tool with explicit confirmation guardrails.',
        workflowSequences: [
          {
            label: 'Zomato MCP Workflow',
            flow: 'MCP Chat Trigger → AI Agent (DeepSeek + Simple Memory) ↔ Zomato MCP Tool',
          },
        ],
        details: [
          'Connects MCP Chat Trigger to an AI Agent configured with DeepSeek Chat Model and Simple Memory',
          'Links the Zomato MCP tool using OAuth2-authenticated MCP server integration',
          'Prompted with explicit confirmation-before-order instructions so the agent asks the user before initiating any ordering action',
          'Scope note: documented from the workflow configuration capture only; no real food order was placed during training or demonstration',
        ],
      },
      {
        repoId: 'day4-repo2',
        title: 'Intelligent Multi-Agent Examination Management System (CampusMind AI)',
        summary:
          'A five-stage sequential multi-agent workflow in n8n ("Day4 CampusMind AI - Gemini Multi-Agent") chaining specialized agents to transform academic inputs into a coordinated examination schedule.',
        workflowSequences: [
          {
            label: 'Sequential Multi-Agent Pipeline (Runs Step by Step, Not in Parallel)',
            flow: 'Academic Data Agent → Scheduling Agent → Resource Agent → Prediction Agent → Coordinator Agent',
          },
        ],
        agents: [
          {
            name: '1. Academic Data Agent',
            model: 'Anthropic Chat Model · Memory 1 · Calculator 1',
            description:
              'Structures and validates incoming academic subject, student, and examination input data before passing it downstream.',
          },
          {
            name: '2. Scheduling Agent',
            model: 'DeepSeek Chat Model · Memory 2 · Day Finder',
            description:
              'Drafts candidate exam dates and session slots sequentially using the structured academic data and the Day Finder tool.',
          },
          {
            name: '3. Resource Agent',
            model: 'Anthropic Chat Model · Memory 3 · Calculator',
            description:
              'Assigns examination rooms, capacity allocations, and invigilator assignments aligned with the proposed schedule.',
          },
          {
            name: '4. Prediction Agent',
            model: 'Google Gemini Model · Memory 4 · Clash Checker',
            description:
              'Reviews the draft schedule for potential clashes and operational risk notes using the Clash Checker tool.',
          },
          {
            name: '5. Coordinator Agent',
            model: 'Google Gemini Model · Memory 5 · Calculator 5',
            description:
              'Consolidates outputs from the preceding sequential stages into the final timetable, risk summary, and student notice.',
          },
        ],
        closingNote:
          'Each agent executes strictly in sequence on the n8n canvas—each stage consumes the previous stage’s output before handing off to the next—followed by an Edit Fields node for final formatting.',
      },
      {
        repoId: 'day4-repo3',
        title: 'Mathematical Calculation Service using n8n and MCP',
        summary:
          'A custom n8n MCP Server ("Day4 MCP Server - Calculator Info") exposing a Calculator tool over Streamable HTTP and tested live using MCP Inspector.',
        workflowSequences: [
          {
            label: 'MCP Server Verification Flow',
            flow: 'MCP Inspector (Streamable HTTP) ↔ Calculator-Info MCP Server Trigger ↔ Calculator Tool',
          },
        ],
        details: [
          'Built in n8n using an MCP Server Trigger node ("Calculator-Info") connected to a Calculator tool node',
          'Connected to MCP Inspector over Streamable HTTP to discover and invoke the exposed tool directly',
          'Verified with live TOOLS/CALL executions shown in the screenshot (output 4; 669ms, 307ms, 299ms) and video recording (input "3+3" returning "6", 1245ms, OK)',
          'Scope note: documentation covers only the basic expression calculations verified in MCP Inspector—no untested mathematical operations are claimed',
        ],
      },
    ],
    outcomes: [
      'Learned how to design external MCP integrations with confirmation instructions for sensitive user actions',
      'Built and exposed a custom MCP Server inside n8n over Streamable HTTP',
      'Verified live MCP tool discovery, invocation, and latency metrics using MCP Inspector',
      'Gained practical experience orchestrating a five-stage sequential multi-agent pipeline in n8n',
      'Saw how specialized tools (Calculator, Day Finder, Clash Checker) and distinct LLMs complement each stage',
      'Documented system boundaries accurately—distinguishing sequential from parallel execution and verified runs from untested capabilities',
    ],
    articleNotes: null,
    status: 'published',
  },
];

export const TECHNICAL_INSIGHTS: TechnicalInsight[] = [
  {
    id: 'generative-ai',
    index: '01',
    title: 'Generative AI',
    group: 'Foundations',
    summary: null,
    trainingNotes: null,
    relatedReference: null,
  },
  {
    id: 'llms',
    index: '02',
    title: 'Large Language Models',
    group: 'Foundations',
    summary: null,
    trainingNotes: null,
    relatedReference: 'Google Gemini, Anthropic (Claude), and DeepSeek chat models appear in uploaded Day 2–4 screenshots',
  },
  {
    id: 'agentic-ai',
    index: '03',
    title: 'Agentic AI',
    group: 'Agent Architecture',
    summary: null,
    trainingNotes: null,
    relatedReference: 'Referenced in Day 1 and Day 3 repository titles and workflows',
  },
  {
    id: 'ai-agents',
    index: '04',
    title: 'AI Agents',
    group: 'Agent Architecture',
    summary: null,
    trainingNotes: null,
    relatedReference: 'AI Agent nodes shown across Day 2, Day 3, and Day 4 workflow screenshots',
  },
  {
    id: 'rag',
    index: '05',
    title: 'Retrieval-Augmented Generation (RAG)',
    group: 'Retrieval Systems',
    summary: null,
    trainingNotes: null,
    relatedReference: 'Shown in Day 2 AI Course Assistant and Day 3 RAG-Retrieve Workflow captures',
  },
  {
    id: 'embeddings-vector-search',
    index: '06',
    title: 'Embeddings and Vector Search',
    group: 'Retrieval Systems',
    summary: null,
    trainingNotes: null,
    relatedReference: 'Embeddings and Simple Vector Store nodes visible in Day 2 and Day 3 ingestion workflows',
  },
  {
    id: 'n8n-automation',
    index: '07',
    title: 'n8n Workflow Automation',
    group: 'Orchestration',
    summary: null,
    trainingNotes: null,
    relatedReference: 'Used across uploaded screenshots and the Day 1 execution video recording',
  },
  {
    id: 'mcp',
    index: '08',
    title: 'Model Context Protocol (MCP)',
    group: 'Protocols & Tooling',
    summary: null,
    trainingNotes: null,
    relatedReference: 'Shown in Day3 MCP7, n8n-MCP GitHub Demo, Day4 Zomato MCP Server, and MCP Inspector',
  },
  {
    id: 'multi-agent-systems',
    index: '09',
    title: 'Multi-Agent Systems',
    group: 'Agent Architecture',
    summary: null,
    trainingNotes: null,
    relatedReference: 'Five-agent chain visible in Day4 CampusMind AI - Gemini Multi-Agent screenshot',
  },
  {
    id: 'prompt-engineering',
    index: '10',
    title: 'Prompt Engineering',
    group: 'Evaluation & Craft',
    summary: null,
    trainingNotes: null,
    relatedReference: null,
  },
  {
    id: 'prompt-evaluation',
    index: '11',
    title: 'Prompt Evaluation',
    group: 'Evaluation & Craft',
    summary: null,
    trainingNotes: null,
    relatedReference: null,
  },
  {
    id: 'local-ai-ollama',
    index: '12',
    title: 'Local AI with Ollama',
    group: 'Infrastructure',
    summary: null,
    trainingNotes: null,
    relatedReference: null,
  },
];

export const ARCHITECTURE_BLUEPRINTS: ArchitectureBlueprint[] = [
  {
    id: 'arch-n8n',
    figureNumber: 'Fig. 01',
    category: 'n8n',
    title: 'n8n Email Automation Flow',
    subtitle: 'Manual trigger connected to Gmail send action',
    dayScope: 'Day 1',
    caption: 'Actual n8n editor screenshot of "Day1 Email Send Workflow" connecting the manual trigger node to Gmail "Send a message".',
    imageSrc: '/assets/aistudio/Screenshot_2026-12-23_222838_88d6f835.png',
    sourceLabel: 'Screenshot_2026-12-23_222838_88d6f835.png',
    repoTitle: 'Agentic AI and n8n Learning Journey — Day 1',
  },
  {
    id: 'arch-rag',
    figureNumber: 'Fig. 02',
    category: 'RAG',
    title: 'AI Course Assistant — RAG Pipeline',
    subtitle: 'Study-file ingestion, embeddings & chat retrieval agent',
    dayScope: 'Day 2',
    caption: 'Actual n8n workflow canvas combining form upload ingestion with Google Gemini, Chat Memory, and Query Data Tool retrieval.',
    imageSrc: '/assets/aistudio/Screenshot_2026-12-23_230039_519de7cb.png',
    sourceLabel: 'Screenshot_2026-12-23_230039_519de7cb.png',
    repoTitle: 'AI Course Assistant — n8n RAG — Day 2',
  },
  {
    id: 'arch-rag-handbook',
    figureNumber: 'Fig. 03',
    category: 'RAG',
    title: 'College Handbook Vector Ingestion',
    subtitle: 'PDF extraction into Simple Vector Store with Google Embeddings',
    dayScope: 'Day 3',
    caption: 'Actual n8n ingestion workflow extracting PDF content into Simple Vector Store using Google Embeddings and Default Data Loader.',
    imageSrc: '/assets/aistudio/Screenshot_2026-12-24_185851_0c77eda9.png',
    sourceLabel: 'Screenshot_2026-12-24_185851_0c77eda9.png',
    repoTitle: 'Intelligent College Knowledge and Academic Assistant',
  },
  {
    id: 'arch-mcp-github',
    figureNumber: 'Fig. 04',
    category: 'MCP',
    title: 'GitHub MCP Agent Integration',
    subtitle: 'DeepSeek AI Agent connected to GitHub MCP tool node',
    dayScope: 'Day 3',
    caption: 'Actual n8n workflow ("n8n-MCP Github Demo") linking MCP Chat, DeepSeek Chat Model, Simple Memory, and the GitHub MCP tool.',
    imageSrc: '/assets/aistudio/Screenshot_2026-12-25_181536_cc47f832.png',
    sourceLabel: 'Screenshot_2026-12-25_181536_cc47f832.png',
    repoTitle: 'AI-Powered GitHub Assistant using MCP',
  },
  {
    id: 'arch-mcp-zomato',
    figureNumber: 'Fig. 05',
    category: 'MCP',
    title: 'Zomato MCP Server Workflow',
    subtitle: 'Conversational AI Agent with external MCP server tool',
    dayScope: 'Day 4',
    caption: 'Actual n8n workflow ("Day4 Zomato MCP Server") pairing MCP Chat, DeepSeek Chat Model, Simple Memory, and the Zomato MCP node.',
    imageSrc: '/assets/aistudio/Screenshot_2026-12-25_183220_ef9129c6.png',
    sourceLabel: 'Screenshot_2026-12-25_183220_ef9129c6.png',
    repoTitle: 'AI-Powered Food Ordering Assistant using MCP',
  },
  {
    id: 'arch-multi-agent',
    figureNumber: 'Fig. 06',
    category: 'Multi-Agent',
    title: 'CampusMind AI Multi-Agent Chain',
    subtitle: '5 specialized agents across Anthropic, DeepSeek & Gemini',
    dayScope: 'Day 4',
    caption: 'Actual n8n multi-agent pipeline connecting Academic Data, Scheduling, Resource, Prediction, and Coordinator agents with custom tools.',
    imageSrc: '/assets/aistudio/Screenshot_2026-12-25_184205_dc8e6890.png',
    sourceLabel: 'Screenshot_2026-12-25_184205_dc8e6890.png',
    repoTitle: 'Intelligent Multi-Agent Examination Management System',
  },
  {
    id: 'arch-projects-inspector',
    figureNumber: 'Fig. 07',
    category: 'Projects',
    title: 'MCP Inspector — Calculator Verification',
    subtitle: 'Live protocol logs and tool call output inspection',
    dayScope: 'Day 4',
    caption: 'Actual MCP Inspector capture verifying Calculator tool calls and latency logs against the Calculator-Info server.',
    imageSrc: '/assets/aistudio/Screenshot_2026-12-24_102950_0212ea3b.png',
    sourceLabel: 'Screenshot_2026-12-24_102950_0212ea3b.png',
    repoTitle: 'Mathematical Calculation Service using n8n and MCP',
  },
];

export const TECHNOLOGIES_LIST: TechnologyItem[] = [
  {
    id: 'n8n',
    name: 'n8n',
    category: 'Automation',
    description:
      'Workflow automation platform used to build AI-powered workflows, connect services, integrate tools, and orchestrate automation processes.',
    status: 'verified',
    iconKey: 'workflow',
    evidence: 'Day 1–Day 4 workflows and demonstration videos.',
    trainingDays: 'Day 1, Day 2, Day 3, Day 4',
    projectIds: ['day1-repo1', 'day2-repo1', 'day3-repo1', 'day4-repo2'],
    projectConnectionLabel: 'All n8n workflows (Day 1–Day 4)',
  },
  {
    id: 'mcp',
    name: 'Model Context Protocol (MCP)',
    category: 'Protocol',
    description:
      'Protocol used to connect AI applications with external tools and services through standardized interfaces.',
    status: 'verified',
    iconKey: 'plug',
    evidence: 'Day 3 and Day 4 MCP workflows and MCP Inspector.',
    trainingDays: 'Day 3, Day 4',
    projectIds: ['day3-repo3', 'day3-repo4', 'day4-repo1', 'day4-repo3'],
    projectConnectionLabel: 'Day 3 and Day 4 MCP workflows',
  },
  {
    id: 'rag',
    name: 'Retrieval-Augmented Generation (RAG)',
    category: 'Retrieval',
    description:
      'Architecture that combines document retrieval with language model generation to produce context-grounded responses.',
    status: 'verified',
    iconKey: 'layers',
    evidence: 'Day 2 AI Course Assistant and Day 3 College Knowledge Assistant workflows.',
    trainingDays: 'Day 2, Day 3',
    projectIds: ['day2-repo1', 'day3-repo1'],
    projectConnectionLabel: 'Day 2 AI Course Assistant; Day 3 College Knowledge Assistant',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Development Platform',
    description:
      'Platform used for source-code management, project documentation, and repository hosting.',
    status: 'verified',
    iconKey: 'github',
    evidence: 'All nine project repositories and GitHub MCP workflow.',
    trainingDays: 'Day 1–Day 4',
    projectIds: ['day3-repo4'],
    projectConnectionLabel: 'All nine repositories; GitHub MCP workflow',
  },
  {
    id: 'google-gemini',
    name: 'Google Gemini',
    category: 'AI Model',
    description:
      "Google's AI model family used for language model and AI-powered workflow integrations.",
    status: 'verified',
    iconKey: 'sparkles',
    evidence: 'Day 2, Day 3, and Day 4 workflow screenshots.',
    trainingDays: 'Day 2, Day 3, Day 4',
    projectIds: ['day2-repo1', 'day3-repo1', 'day3-repo2', 'day4-repo2'],
    projectConnectionLabel: 'Relevant Day 2–Day 4 workflows',
  },
  {
    id: 'claude',
    name: 'Claude',
    category: 'AI Model',
    description:
      "Anthropic's AI model family used as a language model in the multi-agent workflow.",
    status: 'verified',
    iconKey: 'bot',
    evidence: 'Day 4 CampusMind AI workflow.',
    trainingDays: 'Day 4',
    projectIds: ['day4-repo2'],
    projectConnectionLabel: 'Day 4 CampusMind AI',
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    category: 'AI Model',
    description:
      'AI model family integrated into n8n workflows for language model functionality.',
    status: 'verified',
    iconKey: 'cpu',
    evidence: 'Day 3 and Day 4 workflow screenshots.',
    trainingDays: 'Day 3, Day 4',
    projectIds: ['day3-repo3', 'day3-repo4', 'day4-repo1', 'day4-repo2'],
    projectConnectionLabel: 'Day 3 and Day 4 workflows',
  },
  {
    id: 'simple-vector-store',
    name: 'Simple Vector Store',
    category: 'Retrieval Infrastructure',
    description:
      'n8n vector storage component used to store and retrieve embedding-based information. Not a dedicated external vector database.',
    status: 'verified',
    iconKey: 'database',
    evidence: 'Day 3 College Handbook knowledge ingestion workflow.',
    trainingDays: 'Day 3',
    projectIds: ['day3-repo1'],
    projectConnectionLabel: 'Day 3 College Handbook knowledge ingestion',
  },
  {
    id: 'apis',
    name: 'APIs',
    category: 'Integration',
    description:
      'Application Programming Interfaces enable software applications and services to communicate and exchange data.',
    status: 'verified',
    iconKey: 'globe',
    evidence: 'HTTP Request GET operation in the Day 3 Student Research AI Agent workflow.',
    trainingDays: 'Day 3',
    projectIds: ['day3-repo2'],
    projectConnectionLabel: 'Day 3 Student Research AI Agent',
  },
  {
    id: 'ollama',
    name: 'Ollama',
    category: 'Local AI Runtime',
    description: 'Platform for running supported language models locally.',
    status: 'to-confirm',
    iconKey: 'terminal',
    evidence: 'Awaiting workflow evidence or training-note confirmation.',
    trainingDays: 'To confirm',
  },
  {
    id: 'openclaw',
    name: 'OpenClaw',
    category: 'AI Tooling',
    description:
      'AI tooling currently being explored. Exact usage and implementation are pending confirmation.',
    status: 'to-confirm',
    iconKey: 'wrench',
    evidence: 'Awaiting workflow evidence or training-note confirmation.',
    trainingDays: 'To confirm',
  },
  {
    id: 'promptfoo',
    name: 'Promptfoo',
    category: 'Prompt Evaluation',
    description:
      'Tool for testing, evaluating, and comparing AI prompts and model outputs.',
    status: 'to-confirm',
    iconKey: 'clipboard',
    evidence: 'Awaiting workflow evidence or training-note confirmation.',
    trainingDays: 'To confirm',
  },
  {
    id: 'langfuse',
    name: 'Langfuse',
    category: 'Observability',
    description:
      'Platform for tracing, monitoring, and evaluating LLM applications.',
    status: 'to-confirm',
    iconKey: 'activity',
    evidence: 'Awaiting workflow evidence or training-note confirmation.',
    trainingDays: 'To confirm',
  },
  {
    id: 'webhooks',
    name: 'Webhooks',
    category: 'Integration',
    description:
      'HTTP-based triggers that allow external applications to send events or data to a workflow.',
    status: 'to-confirm',
    iconKey: 'webhook',
    evidence: 'Awaiting workflow evidence or training-note confirmation.',
    trainingDays: 'To confirm',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Programming Language',
    description:
      'Programming language used for web development, automation logic, and custom workflow code.',
    status: 'to-confirm',
    iconKey: 'code',
    evidence: 'Awaiting workflow evidence or training-note confirmation.',
    trainingDays: 'To confirm',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Programming Language',
    description:
      'Programming language widely used for AI, machine learning, data processing, and automation.',
    status: 'to-confirm',
    iconKey: 'file-code',
    evidence: 'Awaiting workflow evidence or training-note confirmation.',
    trainingDays: 'To confirm',
  },
];

export const MAJOR_LEARNINGS_SLOTS: LearningSlot[] = [
  {
    index: '01',
    title: 'Workflow Automation with n8n',
    body: 'Learned how to build workflow automation using n8n, connect services, configure nodes, and create practical automation processes.',
  },
  {
    index: '02',
    title: 'Building Knowledge-Based AI Assistants',
    body: 'Understood how RAG works through document extraction, embeddings, vector storage, and retrieval to help AI assistants generate context-aware responses.',
  },
  {
    index: '03',
    title: 'Connecting AI with External Tools Using MCP',
    body: 'Explored the Model Context Protocol and learned how MCP workflows connect AI applications with external tools and services.',
  },
  {
    index: '04',
    title: 'Designing Multi-Agent AI Systems',
    body: 'Gained practical exposure to sequential multi-agent workflows, where specialized agents handle academic data, scheduling, resource allocation, prediction, and coordination.',
  },
];

export const MEDIA_STATS = {
  totalImages: PROJECT_REPOSITORIES.reduce((sum, repo) => sum + repo.images.length, 0),
  totalVideos: PROJECT_REPOSITORIES.reduce((sum, repo) => sum + repo.videos.length, 0),
  totalRepos: PROJECT_REPOSITORIES.length,
};
