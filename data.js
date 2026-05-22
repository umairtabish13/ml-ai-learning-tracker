// ─────────────────────────────────────────────────────────────
//  ML / AI Learning Tracker — Phase Data
//  Exported as window.PHASES_DATA (global)
// ─────────────────────────────────────────────────────────────

window.PHASES_DATA = [
  // ═══════════════════════════════════════════════════════════
  //  PHASE 1 — Python & Math Foundation
  // ═══════════════════════════════════════════════════════════
  {
    id: 1,
    title: "Python & Math Foundation",
    duration: "2–3 weeks",
    icon: "🐍",
    tip: "Focus on practical coding. Don't try to master all the math theory — learn enough to understand what your models are doing.",
    tasks: [
      { id: "p1_t1",  label: "NumPy — arrays, broadcasting, vectorised ops" },
      { id: "p1_t2",  label: "Pandas — load, clean, transform, aggregate data" },
      { id: "p1_t3",  label: "Matplotlib / Seaborn — visualise distributions and trends" },
      { id: "p1_t4",  label: "OOP in Python — classes, inheritance" },
      { id: "p1_t5",  label: "Linear algebra — vectors, matrix multiply, dot products, eigenvectors" },
      { id: "p1_t6",  label: "Statistics — mean/variance, distributions, correlation, hypothesis testing" },
      { id: "p1_t7",  label: "Calculus intuition — gradients, minimising a loss" },
      { id: "p1_t8",  label: "Jupyter notebooks — run, document, export" },
      { id: "p1_t9",  label: "Virtual environments (venv/conda)" },
      { id: "p1_t10", label: "Git for notebooks" }
    ],
    resources: [
      {
        name: "Keith Galli",
        tag: "Channel",
        description: "NumPy & Pandas tutorials",
        url: "https://www.youtube.com/@KeithGalli"
      },
      {
        name: "Data School",
        tag: "Channel",
        description: "Pandas + scikit-learn by Kevin Markham",
        url: "https://www.youtube.com/@dataschool"
      },
      {
        name: "freeCodeCamp — NumPy full course",
        tag: "Playlist",
        description: "4-hour complete NumPy crash course",
        url: "https://www.youtube.com/@freecodecamp"
      },
      {
        name: "Essence of Linear Algebra",
        tag: "Playlist",
        description: "3Blue1Brown visual series",
        url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab"
      },
      {
        name: "Essence of Calculus",
        tag: "Playlist",
        description: "3Blue1Brown gradient intuition",
        url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr"
      },
      {
        name: "StatQuest with Josh Starmer",
        tag: "Channel",
        description: "Stats & ML visuals",
        url: "https://www.youtube.com/@statquest"
      },
      {
        name: "Khan Academy Statistics",
        tag: "Course",
        description: "Free structured stats + exercises",
        url: "https://www.khanacademy.org/math/statistics-probability"
      }
    ],
    project: {
      title: "Math-from-Scratch Linear Regression & EDA Engine",
      objective: "Perform exploratory data analysis and build a Linear Regression model from scratch (using only NumPy for matrix math) to predict housing prices.",
      features: "Matrix multiplication, gradient descent minimization loop, statistical correlation analysis, custom MSE loss function tracking, and residual error visualization dashboards.",
      techStack: "Python, NumPy, Pandas, Matplotlib, Seaborn, Jupyter Notebooks",
      skillsCovered: "Linear algebra, calculus optimization, statistical analysis, Object-Oriented design",
      difficulty: "Beginner",
      expectedOutcome: "Clean Jupyter notebook containing step-by-step mathematical proofs, raw python gradient descent execution, and comprehensive EDA dashboards.",
      portfolioValue: "Demonstrates deep mathematical intuition of optimization methods without relying on high-level ML wrappers like scikit-learn.",
      dataset: "Ames Housing Dataset",
      datasetUrl: "https://www.kaggle.com/c/ames-housing-dataset",
      deployment: "GitHub repository with detailed README and embedded notebook outputs"
    }
  },

  // ═══════════════════════════════════════════════════════════
  //  PHASE 2 — Core Machine Learning
  // ═══════════════════════════════════════════════════════════
  {
    id: 2,
    title: "Core Machine Learning",
    duration: "6–8 weeks",
    icon: "🧠",
    tip: "Build projects as you learn. Theory sticks better when you immediately apply it to real datasets.",
    tasks: [
      { id: "p2_t1",  label: "Regression — linear, polynomial, Ridge/Lasso" },
      { id: "p2_t2",  label: "Classification — logistic regression, decision trees, random forests" },
      { id: "p2_t3",  label: "Clustering — K-means, DBSCAN, PCA, t-SNE" },
      { id: "p2_t4",  label: "Model evaluation — cross-validation, precision/recall/F1, ROC-AUC" },
      { id: "p2_t5",  label: "Feature engineering — encoding, scaling, pipelines" },
      { id: "p2_t6",  label: "Neural network fundamentals — layers, activation functions, backprop" },
      { id: "p2_t7",  label: "Build and train a simple image classifier from scratch" },
      { id: "p2_t8",  label: "CNNs — convolutional layers, pooling, transfer learning" },
      { id: "p2_t9",  label: "Training loop: loss functions, optimisers, learning rate schedulers" },
      { id: "p2_t10", label: "GPU training basics — move tensors to CUDA" }
    ],
    resources: [
      {
        name: "Data School — ML with scikit-learn",
        tag: "Playlist",
        description: "Regression, classification, pipelines",
        url: "https://www.youtube.com/@dataschool"
      },
      {
        name: "Sentdex — ML with Python",
        tag: "Playlist",
        description: "Hands-on from basics to advanced",
        url: "https://www.youtube.com/@sentdex"
      },
      {
        name: "StatQuest — ML playlist",
        tag: "Playlist",
        description: "Decision trees, random forests, SVMs",
        url: "https://www.youtube.com/@statquest"
      },
      {
        name: "Neural Networks: Zero to Hero",
        tag: "Playlist",
        description: "Karpathy — build backprop to GPT from scratch",
        url: "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ"
      },
      {
        name: "fast.ai Practical Deep Learning",
        tag: "Course",
        description: "Jeremy Howard — top-down DL course",
        url: "https://www.youtube.com/@howardjeremyp"
      },
      {
        name: "Sebastian Raschka",
        tag: "Channel",
        description: "ML with PyTorch, modern training pipelines",
        url: "https://www.youtube.com/@SebastianRaschka"
      },
      {
        name: "Stanford CS231n",
        tag: "Course",
        description: "CNN lectures free on YouTube",
        url: "https://www.youtube.com/@stanfordonline"
      }
    ],
    project: {
      title: "Customer Churn Prediction System",
      objective: "Predict whether a customer will leave a subscription platform using machine learning models.",
      features: "Data preprocessing, feature engineering (encoding, scaling), cross-validation, model comparison (Logistic Regression, Decision Trees, Random Forests), pipeline compilation, and performance metric charts.",
      techStack: "Python, Pandas, scikit-learn, Joblib",
      skillsCovered: "Classification, pipelines, feature engineering, metric evaluation (ROC-AUC, Precision-Recall)",
      difficulty: "Intermediate",
      expectedOutcome: "Trained scikit-learn pipeline saved to disk, evaluation report showing ROC-AUC curves, precision-recall tradeoffs, and feature importances.",
      portfolioValue: "Showcases robust model selection pipelines, feature scaling discipline, and production-ready ML engineering code.",
      dataset: "IBM Telco Customer Churn Dataset",
      datasetUrl: "https://www.kaggle.com/datasets/blastchar/telco-customer-churn",
      deployment: "Hugging Face Spaces (using Streamlit / Gradio wrapper)"
    }
  },

  // ═══════════════════════════════════════════════════════════
  //  PHASE 3 — LLMs & Modern AI Systems
  // ═══════════════════════════════════════════════════════════
  {
    id: 3,
    title: "LLMs & Modern AI Systems",
    duration: "6–8 weeks",
    icon: "🤖",
    tip: "The LLM space moves fast. Focus on fundamentals (transformers, embeddings, RAG) rather than chasing every new tool.",
    tasks: [
      { id: "p3_t1",  label: "Transformer architecture — attention, embeddings, tokens" },
      { id: "p3_t2",  label: "How inference works — temperature, top-p, context windows" },
      { id: "p3_t3",  label: "Prompt engineering — zero-shot, few-shot, chain-of-thought" },
      { id: "p3_t4",  label: "Load and run models from Hugging Face Hub" },
      { id: "p3_t5",  label: "Tokenisers — tokenisation, special tokens, padding" },
      { id: "p3_t6",  label: "Fine-tuning with Trainer API" },
      { id: "p3_t7",  label: "Parameter-efficient fine-tuning — LoRA/QLoRA with PEFT" },
      { id: "p3_t8",  label: "Vector databases — Chroma, Pinecone, or Weaviate" },
      { id: "p3_t9",  label: "Embeddings — generate, store, search by semantic similarity" },
      { id: "p3_t10", label: "Build a RAG pipeline — chunk docs, embed, retrieve, generate" },
      { id: "p3_t11", label: "LangChain or LlamaIndex — chains, agents, tool use" },
      { id: "p3_t12", label: "Anthropic/OpenAI APIs — call models, handle streaming, manage cost" }
    ],
    resources: [
      {
        name: "Let's build GPT from scratch",
        tag: "Video",
        description: "Karpathy builds a GPT — best transformer resource",
        url: "https://www.youtube.com/watch?v=kCc8FmEb1nY"
      },
      {
        name: "Deep Dive into LLMs",
        tag: "Video",
        description: "Karpathy's 3-hour LLM under-the-hood overview",
        url: "https://www.youtube.com/watch?v=7xTGNNLPyMI"
      },
      {
        name: "Jay Alammar — Illustrated Transformer",
        tag: "Video",
        description: "Visual walkthrough of attention mechanism",
        url: "https://www.youtube.com/@JayAlammar"
      },
      {
        name: "Hugging Face NLP Course",
        tag: "Course",
        description: "Official free course — transformers, fine-tuning, datasets",
        url: "https://www.youtube.com/@HuggingFace"
      },
      {
        name: "Krish Naik — Fine-tuning LLMs",
        tag: "Playlist",
        description: "LoRA/QLoRA with Hugging Face PEFT",
        url: "https://www.youtube.com/@krishnaik06"
      },
      {
        name: "freeCodeCamp — RAG from scratch",
        tag: "Video",
        description: "Full RAG system with LangChain",
        url: "https://www.youtube.com/@freecodecamp"
      },
      {
        name: "Krish Naik — LangChain & LlamaIndex",
        tag: "Playlist",
        description: "Practical LLM app tutorials",
        url: "https://www.youtube.com/@krishnaik06"
      },
      {
        name: "Sam Witteveen — LLM apps",
        tag: "Channel",
        description: "Building with OpenAI, LangChain, Anthropic",
        url: "https://www.youtube.com/@samwitteveenai"
      }
    ],
    project: {
      title: "Multi-Source RAG Knowledge Base with Semantic Search",
      objective: "Ingest text/PDF files, compute vector embeddings, index them in a vector database, and perform semantic retrieval to answer user queries with an LLM.",
      features: "Document chunking, Hugging Face embedding generation, local ChromaDB indexing, context reranking, prompt templating, and generative chat interface.",
      techStack: "Python, LangChain/LlamaIndex, Hugging Face Hub, ChromaDB, OpenAI/Anthropic API, Streamlit",
      skillsCovered: "Embedding generation, vector indexing, retrieval augmentation (RAG), prompt engineering",
      difficulty: "Intermediate-Advanced",
      expectedOutcome: "A fully functional local RAG engine with a chat interface capable of answering queries based strictly on the ingested documents.",
      portfolioValue: "Proves competency in building modern LLM-augmented retrieval systems and vector indexing operations.",
      dataset: "Custom-generated dataset (Reference documents of your choice)",
      deployment: "Streamlit Community Cloud"
    }
  },

  // ═══════════════════════════════════════════════════════════
  //  PHASE 4 — Production ML Engineering
  // ═══════════════════════════════════════════════════════════
  {
    id: 4,
    title: "Production ML Engineering",
    duration: "4–6 weeks",
    icon: "🚀",
    tip: "You don't need to master DevOps. Learn enough Docker and cloud to ship your models — then deepen as needed.",
    tasks: [
      { id: "p4_t1",  label: "FastAPI — wrap any model in a REST API with input validation" },
      { id: "p4_t2",  label: "Async inference — handle concurrent requests" },
      { id: "p4_t3",  label: "Streaming responses — token-by-token output for LLM apps" },
      { id: "p4_t4",  label: "Docker — containerise a model + FastAPI app end-to-end" },
      { id: "p4_t5",  label: "Deploy to Hugging Face Spaces, Railway, or Render" },
      { id: "p4_t6",  label: "Basic cloud: AWS SageMaker or GCP Vertex AI" },
      { id: "p4_t7",  label: "Experiment tracking with MLflow or Weights & Biases" },
      { id: "p4_t8",  label: "Model versioning and artifact storage" },
      { id: "p4_t9",  label: "Monitoring — detect data drift and model degradation" },
      { id: "p4_t10", label: "CI/CD for ML — run tests and redeploy on code changes" }
    ],
    resources: [
      {
        name: "Krish Naik — FastAPI for ML",
        tag: "Playlist",
        description: "Deploy ML models as REST APIs",
        url: "https://www.youtube.com/@krishnaik06"
      },
      {
        name: "freeCodeCamp — FastAPI full course",
        tag: "Video",
        description: "3-hour beginner-to-production FastAPI",
        url: "https://www.youtube.com/@freecodecamp"
      },
      {
        name: "DataTalks.Club — MLOps Zoomcamp",
        tag: "Course",
        description: "Free MLOps: MLflow, Docker, monitoring",
        url: "https://www.youtube.com/@DataTalksClub"
      },
      {
        name: "Weights & Biases tutorials",
        tag: "Channel",
        description: "Experiment tracking and hyperparameter sweeps",
        url: "https://www.youtube.com/@WeightsBiases"
      },
      {
        name: "Full Stack Deep Learning",
        tag: "Course",
        description: "Training, deployment, monitoring lifecycle",
        url: "https://www.youtube.com/@TheFullStack"
      },
      {
        name: "freeCodeCamp — Docker full course",
        tag: "Video",
        description: "4-hour Docker containers and compose",
        url: "https://www.youtube.com/@freecodecamp"
      },
      {
        name: "TechWorld with Nana — Docker",
        tag: "Playlist",
        description: "Docker crash course and docker-compose",
        url: "https://www.youtube.com/@TechWorldwithNana"
      }
    ],
    project: {
      title: "Production-Grade Image Classifier with FastAPI & Docker",
      objective: "Deploy a pre-trained deep learning convolutional neural network (e.g. ResNet) behind a high-throughput, containerized REST API with async processing.",
      features: "FastAPI endpoint routing, input validation (Pydantic), async request handling, GPU/CPU multi-threading execution, Docker containerization, and API health testing.",
      techStack: "Python, PyTorch, FastAPI, Pydantic, Docker, Uvicorn",
      skillsCovered: "Containerization, REST API design, input serialization/validation, Docker deployment, model serving",
      difficulty: "Advanced",
      expectedOutcome: "Containerized image prediction API responding under 100ms, with fully documented Swagger UI.",
      portfolioValue: "Establishes strong containerization (Docker) capabilities, API design best practices, and enterprise-level model serving reliability.",
      dataset: "No external dataset required",
      deployment: "Render / Railway / AWS App Runner"
    }
  },

  // ═══════════════════════════════════════════════════════════
  //  PHASE 5 — Portfolio & Job Launch
  // ═══════════════════════════════════════════════════════════
  {
    id: 5,
    title: "Portfolio & Job Launch",
    duration: "ongoing",
    icon: "💼",
    tip: "Quality over quantity. Three polished projects beat ten half-finished repos. Make your work easy to find and understand.",
    tasks: [
      { id: "p5_t1",  label: "Build Project 1: End-to-end RAG app — ingest docs, semantic search, LLM answer" },
      { id: "p5_t2",  label: "Build Project 2: Fine-tuned model on a custom task — deployed via API" },
      { id: "p5_t3",  label: "Build Project 3: ML pipeline with experiment tracking + deployed endpoint" },
      { id: "p5_t4",  label: "Each project: live demo + clean README + short write-up" },
      { id: "p5_t5",  label: "ML system design interview prep — recommendation engine, content moderation" },
      { id: "p5_t6",  label: "ML theory interview questions — bias/variance, overfitting, attention, RAG vs fine-tuning" },
      { id: "p5_t7",  label: "Python/DSA prep — arrays, hashmaps, time complexity" },
      { id: "p5_t8",  label: "Kaggle — complete at least one competition" },
      { id: "p5_t9",  label: "Resume: lead with projects and models shipped" },
      { id: "p5_t10", label: "GitHub: pinned repos, good READMEs, consistent activity" },
      { id: "p5_t11", label: "Write one technical blog post or LinkedIn article" },
      { id: "p5_t12", label: "Engage in AI community — Hugging Face forums, AI Twitter, meetups" }
    ],
    resources: [
      {
        name: "Ken Jee",
        tag: "Channel",
        description: "DS/ML portfolio, resume, LinkedIn tips",
        url: "https://www.youtube.com/@KenJee_ds"
      },
      {
        name: "Tina Huang",
        tag: "Channel",
        description: "Landing ML/data roles, interview prep",
        url: "https://www.youtube.com/@TinaHuang1"
      },
      {
        name: "Andrej Karpathy",
        tag: "Channel",
        description: "Best channel to stay current with AI",
        url: "https://www.youtube.com/@AndrejKarpathy"
      },
      {
        name: "Yannic Kilcher",
        tag: "Channel",
        description: "Research paper walkthroughs",
        url: "https://www.youtube.com/@YannicKilcher"
      },
      {
        name: "AI Explained",
        tag: "Channel",
        description: "AI news and model release summaries",
        url: "https://www.youtube.com/@aiexplained-official"
      }
    ],
    project: {
      title: "End-to-End MLOps Pipeline with telemetry & Drift Detection",
      objective: "Build a continuous training pipeline that tracks experiments, versions models, runs CI/CD integration tests, deploys the champion model, and monitors data drift.",
      features: "Automated training ETL, MLflow registry logging, Weights & Biases telemetry tracking, Evidently AI data drift reporting, automated GitHub Actions CI/CD trigger.",
      techStack: "Python, scikit-learn, MLflow, Weights & Biases, Evidently AI, GitHub Actions, Docker, FastAPI",
      skillsCovered: "MLOps pipelines, continuous integration (CI/CD), telemetry monitoring, model drift testing, pipeline triggers",
      difficulty: "Advanced (Production-Grade)",
      expectedOutcome: "Live dashboard showing model telemetry, active experiment charts on W&B, automated CI/CD pipeline triggers on GitHub, and a live prediction endpoint.",
      portfolioValue: "The ultimate MLOps showcase representing professional, production-grade model lifecycle management capabilities.",
      dataset: "California Housing Dataset",
      datasetUrl: "https://scikit-learn.org/stable/datasets/real_world.html#california-housing-dataset",
      deployment: "Render (FastAPI endpoint) and Hugging Face (Drift & Monitoring dashboard)"
    }
  }
];
