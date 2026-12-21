export interface GoogleLiveUpdate {
  id: string;
  toolId: string;
  toolName: string;
  category: string;
  title: string;
  summary: string;
  pubDate: string;
  badge: 'Model Release' | 'Feature Drop' | 'Architecture' | 'SDK Update' | 'Security';
  officialUrl: string;
  isRecent?: boolean;
}

export const LAST_SYNCED_TIMESTAMP = '2026-12-21T23:53:15.021Z';
export const SYNC_STATUS: 'ONLINE' | 'SYNCING' | 'MAINTENANCE' = 'ONLINE';

export const LIVE_UPDATES_DATA: GoogleLiveUpdate[] = [
  {
    "id": "up-firebase-mxxxki6k-fmkb",
    "toolId": "firebase",
    "toolName": "Firebase",
    "category": "Cloud",
    "title": "Firebase Authentication triggers for 2nd gen Cloud Functions",
    "summary": "Build and migrate Firebase Auth 2nd gen triggers with onUserCreated and onUserDeleted in Cloud Functions (Node.js and Python) on Eventarc and Cloud Run.",
    "pubDate": "2026-12-21",
    "badge": "Feature Drop",
    "officialUrl": "https://firebase.blog/posts/2026/12/auth-triggers-2nd-gen-functions",
    "isRecent": true
  },
  {
    "id": "up-gemini-mxthwswq-qsdi",
    "toolId": "gemini",
    "toolName": "Gemini",
    "category": "AI & ML",
    "title": "Thinking Less, Answering Faster: RL Fine-Tuning Gemma 4 for BigQuery Conversational Analytics w",
    "summary": "This post details how Google used end-to-end reinforcement learning (RL) with Group Relative Policy Optimization (GRPO) to fine-tune Gemma 4 31B for BigQuery Conversational Analyti",
    "pubDate": "2026-12-18",
    "badge": "Feature Drop",
    "officialUrl": "https://developers.googleblog.com/thinking-less-answering-faster-rl-fine-tuning-gemma-4-for-bigquery-conversational-analytics-with-tunix-on-tpus/",
    "isRecent": true
  },
  {
    "id": "up-gemini-mxt8ht8q-hrdc",
    "toolId": "gemini",
    "toolName": "Gemini",
    "category": "AI & ML",
    "title": "Go agentic across robotics domains with Gemini Helium and Google Antigravity",
    "summary": "We expand Google Antigravity's robotics support across domains, from planning and control, simulation, hardware design and human-robot interaction to help developers build faster w",
    "pubDate": "2026-12-18",
    "badge": "Feature Drop",
    "officialUrl": "https://developers.googleblog.com/go-agentic-across-robotics-domains-with-gemini-helium-and-google-antigravity/",
    "isRecent": true
  },
  {
    "id": "up-firebase-mxsef8o3-b3pn",
    "toolId": "firebase",
    "toolName": "Firebase",
    "category": "Cloud",
    "title": "Bringing your MongoDB workloads to Firestore",
    "summary": "Migrate your MongoDB collections and MQL code to Firestore Enterprise edition with zero rewrites, and use Firebase Client SDKs and Security Rules on the same database.",
    "pubDate": "2026-12-17",
    "badge": "Feature Drop",
    "officialUrl": "https://firebase.blog/posts/2026/12/mongodb-workloads-to-firestore",
    "isRecent": true
  },
  {
    "id": "up-google-ai-studio-mxsef8o3-a889",
    "toolId": "google-ai-studio",
    "toolName": "Google Ai Studio",
    "category": "Cloud",
    "title": "Build full-stack Android apps with AI features using Google AI Studio and Firebase",
    "summary": "Official update published on Firebase Blog.",
    "pubDate": "2026-11-17",
    "badge": "Feature Drop",
    "officialUrl": "https://firebase.blog/posts/2026/11/full-stack-android-apps-ai-studio-integration",
    "isRecent": true
  },
  {
    "id": "up-gemini-mxs2vvjv-hkze",
    "toolId": "gemini",
    "toolName": "Gemini",
    "category": "AI & ML",
    "title": "Run Gemma 4 faster on desktop with new LiteRT accelerators",
    "summary": "LiteRT is expanding Gemma 4 acceleration on desktop across three vendor-native backends: NVIDIA TensorRT RTX, Apple Core AI, and OpenVINO™. Desktop-grade models are now available o",
    "pubDate": "2026-12-17",
    "badge": "Feature Drop",
    "officialUrl": "https://developers.googleblog.com/run-gemma-4-faster-on-desktop-with-new-litert-accelerators/",
    "isRecent": true
  },
  {
    "id": "up-gemini-mxrum92p-3yyp",
    "toolId": "gemini",
    "toolName": "Gemini",
    "category": "AI & ML",
    "title": "Beyond the chat window: Calling Gemini Enterprise agents with A2A",
    "summary": "Learn how to invoke custom ADK, A2A, Dialogflow, and Workflow Builder chat agents registered in Gemini Enterprise from external apps, custom portals, and multi-agent orchestrators ",
    "pubDate": "2026-12-17",
    "badge": "Feature Drop",
    "officialUrl": "https://developers.googleblog.com/beyond-the-chat-window-calling-gemini-enterprise-agents-with-a2a/",
    "isRecent": true
  },
  {
    "id": "up-firebase-mxribu6j-h4kh",
    "toolId": "firebase",
    "toolName": "Firebase",
    "category": "Cloud",
    "title": "Introducing Firebase agent skills for Google Analytics",
    "summary": "Developers can equip coding agents with specialized Firebase skills to seamlessly initialize Google Analytics and instrument screenviews across modern UI frameworks.",
    "pubDate": "2026-11-10",
    "badge": "Feature Drop",
    "officialUrl": "https://firebase.blog/posts/2026/11/firebase-skills-for-google-analytics",
    "isRecent": true
  },
  {
    "id": "up-gemini-mxr0nw1o-782h",
    "toolId": "gemini",
    "toolName": "Gemini",
    "category": "AI & ML",
    "title": "Evaluating sandbox agents with Harbor on Gemini platform",
    "summary": "When an agent modifies files, databases, or services, checking only its final reply or trajectory cannot prove the resulting state is right. Managed Harbor sandbox evaluation, now ",
    "pubDate": "2026-12-17",
    "badge": "Feature Drop",
    "officialUrl": "https://developers.googleblog.com/evaluating-sandbox-agents-with-harbor-on-gemini-platform/",
    "isRecent": true
  },
  {
    "id": "up-google-ai-studio-mxpursb0-ow7i",
    "toolId": "google-ai-studio",
    "toolName": "Google Ai Studio",
    "category": "AI & ML",
    "title": "Google AI Studio: Publish more, see your data, track usage",
    "summary": "Google AI Studio is rolling out three upgrades for building apps: publish up to 10 apps at no cost, inspect and edit live data with a built-in Firestore Database Viewer, and monito",
    "pubDate": "2026-12-16",
    "badge": "Feature Drop",
    "officialUrl": "https://developers.googleblog.com/publish-more-apps-google-ai-studio/",
    "isRecent": true
  },
  {
    "id": "up-google-ai-studio-mxnx6bxq-tvod",
    "toolId": "google-ai-studio",
    "toolName": "Google Ai Studio",
    "category": "AI & ML",
    "title": "Tuning evaluation metrics to your agent's domain",
    "summary": "Built-in AutoRaters give you zero-setup triage across simulated and production agent traces, but hill-climbing prompt, tool, and harness fixes needs metrics tuned to your domain ru",
    "pubDate": "2026-12-14",
    "badge": "Feature Drop",
    "officialUrl": "https://developers.googleblog.com/tuning-evaluation-metrics-to-your-agents-domain/",
    "isRecent": true
  },
  {
    "id": "up-gemini-mxfjh2vs-5r03",
    "toolId": "gemini",
    "toolName": "Gemini",
    "category": "AI & ML",
    "title": "Bringing Health AI to the Edge with MedGemma 2",
    "summary": "MedGemma 2 E4B is now available for Google AI Edge, enabling developers to run multimodal, tool-enabled health AI models 100% offline with mixed-precision INT4 quantization (~4–5 G",
    "pubDate": "2026-12-09",
    "badge": "Feature Drop",
    "officialUrl": "https://developers.googleblog.com/bringing-health-ai-to-the-edge-with-medgemma-2/",
    "isRecent": true
  },
  {
    "id": "up-gemini-mxeyuggg-3ws3",
    "toolId": "gemini",
    "toolName": "Gemini",
    "category": "AI & ML",
    "title": "Securing machine-to-machine access to Gemini Enterprise agents",
    "summary": "This post explains how to secure machine-to-machine access to Gemini Enterprise agents using a two-layer Cloud IAM architecture to enforce least-privilege isolation. It outlines th",
    "pubDate": "2026-12-08",
    "badge": "Feature Drop",
    "officialUrl": "https://developers.googleblog.com/securing-machine-to-machine-access-to-gemini-enterprise-agents/",
    "isRecent": true
  },
  {
    "id": "up-gemini-mx8rxpom-f49t",
    "toolId": "gemini",
    "toolName": "Gemini",
    "category": "AI & ML",
    "title": "Bringing Google Antigravity to Your Eclipse IDE!",
    "summary": "Google Antigravity is now available on the Eclipse Marketplace, bringing autonomous Gemini-powered AI agents directly into your enterprise Eclipse workspace. The extension integrat",
    "pubDate": "2026-12-04",
    "badge": "Feature Drop",
    "officialUrl": "https://developers.googleblog.com/bringing-google-antigravity-to-your-eclipse-ide/",
    "isRecent": true
  },
  {
    "id": "up-vertex-ai-mwvgk5ni-6b5w",
    "toolId": "vertex-ai",
    "toolName": "Vertex Ai",
    "category": "AI & ML",
    "title": "From Files to Cited Answers in One API Call: Managed Ingestion and SearchDocuments in Agent Ret",
    "summary": "Agent Retrieval in Vertex AI introduces managed ingestion and SearchDocuments to replace custom chunking and embedding pipelines. Developers can now import document and video files",
    "pubDate": "2026-11-25",
    "badge": "Feature Drop",
    "officialUrl": "https://developers.googleblog.com/from-files-to-cited-answers-in-one-api-call-managed-ingestion-and-searchdocuments-in-agent-retrieval/",
    "isRecent": true
  },
  {
    "id": "up-google-ai-studio-mwu53w25-o7sl",
    "toolId": "google-ai-studio",
    "toolName": "Google Ai Studio",
    "category": "AI & ML",
    "title": "Did the user ask for this? Securing AI agents against intent hijacking with Semantic governance",
    "summary": "Semantic governance policies protect AI agents from indirect prompt injection and intent hijacking by validating every proposed tool call against user intent and natural language c",
    "pubDate": "2026-11-24",
    "badge": "Feature Drop",
    "officialUrl": "https://developers.googleblog.com/did-the-user-ask-for-this-securing-ai-agents-against-intent-hijacking-with-semantic-governance-policies/",
    "isRecent": true
  },
  {
    "id": "up-gemini-mwplzxxb-tuwa",
    "toolId": "gemini",
    "toolName": "Gemini",
    "category": "AI & ML",
    "title": "How to securely connect internal Cloud Run MCP servers to Gemini Enterprise",
    "summary": "How to connect Gemini Enterprise privately to internal StreamableHTTP MCP servers on Cloud Run using Egress Agent Gateway, Private Service Connect, FQDN-scoped Private Cloud DNS, a",
    "pubDate": "2026-11-20",
    "badge": "Feature Drop",
    "officialUrl": "https://developers.googleblog.com/how-to-securely-connect-internal-cloud-run-mcp-servers-to-gemini-enterprise/",
    "isRecent": true
  },
  {
    "id": "up-gemini-mwplzxxb-08zl",
    "toolId": "gemini",
    "toolName": "Gemini",
    "category": "AI & ML",
    "title": "How to handle user, connector, and agent auth in Gemini Enterprise with a custom UI",
    "summary": "When building a custom enterprise UI on top of Gemini Enterprise's :streamAssist API, developers must manually implement three core authentication layers. These include authenticat",
    "pubDate": "2026-11-20",
    "badge": "Feature Drop",
    "officialUrl": "https://developers.googleblog.com/how-to-handle-user-connector-and-agent-auth-in-gemini-enterprise-with-a-custom-ui/",
    "isRecent": true
  },
  {
    "id": "up-firebase-mwojwqqj-o3us",
    "toolId": "firebase",
    "toolName": "Firebase",
    "category": "Cloud",
    "title": "Building an iOS app in 6 hours with Firebase and Antigravity",
    "summary": "We built a production-ready iOS app with Firebase, including authentication, Firestore, Cloud Messaging, Cloud Functions and App Check, in just six hours using Google&apos;s Antigr",
    "pubDate": "2026-10-08",
    "badge": "Feature Drop",
    "officialUrl": "https://firebase.blog/posts/2026/09/build-ios-app-firebase-antigravity",
    "isRecent": true
  },
  {
    "id": "up-gemini-mwo7o6io-3tc8",
    "toolId": "gemini",
    "toolName": "Gemini",
    "category": "AI & ML",
    "title": "Multi-Turn Agentic Reinforcement Learning with Tunix and Gemma 4 on Google TPUs",
    "summary": "This post walks developers through training a multi-turn, tool-using LLM agent using Tunix and Gemma 4 on Cloud TPUs. By leveraging agentic Group Relative Policy Optimization (GRPO",
    "pubDate": "2026-11-19",
    "badge": "Feature Drop",
    "officialUrl": "https://developers.googleblog.com/multi-turn-agentic-reinforcement-learning-with-tunix-and-gemma-4-on-google-tpus/",
    "isRecent": true
  }
];
