/**
 * All of the portfolio's content lives in this file.
 *
 * Anything marked `PLACEHOLDER` still needs a real detail or Abdul's
 * go-ahead before launch. Search this file for "PLACEHOLDER" to find every
 * spot. Items with `placeholder: true` get a small "Placeholder" badge on
 * the page so nothing unconfirmed ships by accident; set it to false (or
 * remove it) once the item is final.
 */

export interface Link {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  context: string;
  description: string;
  highlights: string[];
  tags: string[];
  links: Link[];
  placeholder?: boolean;
}

export interface Job {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  placeholder?: boolean;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface Paper {
  title: string;
  meta: string;
  summary?: string;
  links: Link[];
  placeholder?: boolean;
}

export const site = {
  name: 'Abdul Samad',
  role: 'Software Engineer building reliable AI systems',
  tagline:
    'I build retrieval-augmented assistants, document-AI pipelines and LLM evaluations that know when to say “I don’t know.”',
  credential: 'BS Software Engineering at IMSciences Peshawar · CGPA 3.92 · 1st position',
  description:
    'Software Engineering student (CGPA 3.92, 1st position) building grounded AI systems: hybrid RAG, document AI and LLM hallucination research.',
  location: 'Peshawar, Pakistan',
  availability: 'Open to AI/ML internships' as string | null,
  // PLACEHOLDER: waiting on Abdul to confirm a public version of the CV.
  // Add the PDF to /public (e.g. /abdul-samad-cv.pdf) and set the path here. null hides the button.
  resumeUrl: null as string | null,
};

export const about = {
  paragraphs: [
    'I’m a third-year Software Engineering student at the Institute of Management Sciences in Peshawar, where I hold first position in my class with a 3.92 CGPA. Most of my time goes into one question: how do you make language models useful without letting them make things up?',
    'That question shapes everything I work on, from retrieval-augmented assistants that refuse to answer when their sources don’t support a reply, to OCR pipelines that check financial documents for errors, to my own research measuring how far retrieval and self-consistency voting can cut hallucinations in a small open model, and what that costs in latency.',
    'Along the way I’ve completed four AI/ML internships, competed in hackathons with GDG and HEC, and built a solid base in classical ML, from Random Forests to neural networks. I’m looking for opportunities in AI/ML and software engineering where reliability matters as much as capability.',
    'Outside of code I’m Class Representative for my batch, a member of the Green Youth Movement and the Art and Culture Society, and I play football whenever I can.',
  ],
  facts: [
    { label: 'Based in', value: 'Peshawar, Pakistan' },
    { label: 'CGPA', value: '3.92 / 4.00' },
    { label: 'Focus', value: 'RAG · Document AI · LLM evaluation' },
    { label: 'Languages', value: 'Urdu, English' },
  ],
  education: {
    degree: 'B.S. Software Engineering',
    school: 'Institute of Management Sciences (IMSciences), Peshawar',
    period: 'Sep 2024 – Jun 2028 (expected)',
    highlights: [
      'CGPA 3.92 / 4.00 · 1st Position Holder',
      'A+ in Design and Analysis of Algorithms, Data Structures, Linear Algebra',
      'Class Representative, BSSE',
    ],
  },
};

const GITHUB = 'https://github.com/abdulsamad-codes';

export const projects: Project[] = [
  {
    title: 'Dastak',
    context: 'Citizen-service AI assistant · KPITB internship · Jul–Aug 2026',
    description:
      'A retrieval-augmented assistant that helps citizens navigate Khyber Pakhtunkhwa government digital services. It blends ChromaDB semantic search with BM25 keyword search, so it matches both what people mean and the exact service names they type. Abstention guardrails make it say “I don’t know” when the source documents don’t support an answer, instead of guessing.',
    highlights: [
      'Hybrid vector and lexical retrieval with LangGraph orchestration',
      'Abstention guardrails against unsupported answers',
      'Knowledge base built from a guide I wrote covering 17 government services',
      'In development with KPITB; services are being added',
    ],
    tags: ['Python', 'LangChain', 'LangGraph', 'ChromaDB', 'BM25'],
    links: [],
  },
  {
    title: 'Thalven AI',
    context: 'GDG DevFest Buildathon · Nov 2026',
    description:
      'A multi-tenant agentic RAG assistant designed so one organisation’s data can never leak into another’s answers. Tenant isolation is enforced in the database itself, answers carry verifiable inline citations, and it supports two-way voice.',
    highlights: [
      'Multi-tenant isolation with PostgreSQL RLS and RBAC',
      'Hybrid vector and lexical retrieval with inline citations',
      'Prompt-injection guardrails and bidirectional voice',
    ],
    tags: ['Python', 'FastAPI', 'PostgreSQL'],
    // PLACEHOLDER: points at the GitHub profile until the Thalven AI repo link is known.
    links: [{ label: 'GitHub', href: GITHUB }],
    placeholder: true,
  },
  {
    title: 'LLM Hallucination Benchmarking',
    context: 'Research · Lead author · Sep–Dec 2026',
    description:
      'How much can a small open model’s hallucinations be reduced without labelled data, and what does it cost in speed? I benchmarked TF-IDF and BM25 retrieval alongside label-free self-consistency voting on Qwen2.5-3B-Instruct across TruthfulQA, FEVER and HaluEval.',
    highlights: ['Retrieval vs. voting accuracy–latency trade-offs', 'Three hallucination benchmarks'],
    tags: ['Python', 'Qwen2.5-3B', 'BM25', 'TF-IDF'],
    // PLACEHOLDER: add code or preprint link if public.
    links: [],
    placeholder: true,
  },
  {
    title: 'AgriGuard 2.0',
    context: 'Solo rebuild · May 2026',
    description:
      'Farmers photograph a crop leaf and get a diagnosis and treatment plan. AgriGuard started as a team project at the HEC Generative AI Hackathon; I rebuilt it solo as a full-stack platform with modular diagnostic REST APIs and a React front end.',
    highlights: ['From hackathon prototype to solo full-stack rebuild', 'Modular REST API design with FastAPI'],
    tags: ['Python', 'FastAPI', 'React'],
    // PLACEHOLDER: add the repo link once pushed.
    links: [],
    placeholder: true,
  },
  {
    title: 'Classical ML Toolkit',
    context: 'Arch Technologies internship · Mar–Apr 2026',
    description: 'Three end-to-end models built from raw data to evaluation.',
    highlights: [
      'House prices: Random Forest on 20,640 records, R² 0.82, RMSE $48,941',
      'Spam classifier: TF-IDF (5,000 features) with Multinomial Naive Bayes',
      'Digit recognition: MLP on MNIST, over 97% accuracy',
    ],
    tags: ['scikit-learn', 'Pandas', 'NumPy'],
    // PLACEHOLDER: add repo links.
    links: [],
    placeholder: true,
  },
  {
    title: 'Document Verification Pipeline',
    context: 'KPITB internship · Jul–Aug 2026',
    description:
      'An automated checker for scanned financial documents. It extracts text from KYC forms, bank statements and invoices, scores its own confidence, and runs a rule engine that flags format mismatches, missing fields and invalid account numbers. A React front end shows the extracted data and highlights failures in real time.',
    highlights: [
      'OCR extraction with per-field confidence scores',
      'Rule-based validation engine',
      'Presented to department stakeholders, who asked for batch processing and Urdu-script OCR next',
    ],
    tags: ['Python', 'PaddleOCR', 'PyMuPDF', 'React'],
    links: [],
  },
];

export const otherProjects = [
  'Hospital Management System (C++, OOP, file persistence, 2025)',
  'Responsive multi-page educational website (HTML, CSS, JavaScript)',
];

export const research: Paper[] = [
  {
    title:
      'Accuracy–Latency Trade-offs of Retrieval and Label-Free Voting for a 3B Open Language Model on Three Hallucination Benchmarks',
    meta: 'Lead author · IMSciences · Manuscript in preparation, 2026',
    links: [],
  },
  // PLACEHOLDER: a second, co-authored paper is in progress; add it once
  // Abdul confirms it can be listed publicly.
];

export const experience: Job[] = [
  {
    role: 'AI & Machine Learning Intern',
    company: 'Khyber Pakhtunkhwa IT Board (KPITB)',
    location: 'Peshawar, on-site',
    period: 'Jul – Aug 2026',
    highlights: [
      'Built Dastak, a hybrid-RAG citizen-service assistant with abstention guardrails (LangChain, LangGraph, ChromaDB, BM25).',
      'Built an OCR document-verification pipeline with confidence scoring, rule-based validation and a React interface.',
      'Owned technical documentation: a structured guide to 17 KP government services.',
      'Parsed Annual Development Programme budget PDFs into structured datasets with pdfplumber.',
    ],
  },
  {
    role: 'Artificial Intelligence Intern',
    company: 'DecodeLabs',
    location: 'Virtual',
    period: 'May 2026',
    highlights: [
      'Explored agentic AI framework patterns in Python and built automation scripts that cut manual setup in recurring data workflows.',
    ],
  },
  {
    role: 'Machine Learning Intern',
    company: 'Arch Technologies',
    location: 'Remote',
    period: 'Mar – Apr 2026',
    highlights: [
      'Built a Random Forest house-price model (R² 0.82), a Naive Bayes spam classifier and an MNIST neural network (97%+).',
    ],
  },
  {
    role: 'Machine Learning Program Intern',
    company: 'Elevvo',
    location: 'Remote',
    period: 'Sep – Oct 2025',
    highlights: [
      'Hands-on modules in NumPy, Pandas and TensorFlow; applied Logistic Regression and K-Means to real datasets.',
    ],
  },
];

export const skills: SkillGroup[] = [
  { name: 'Languages', items: ['Python', 'SQL', 'JavaScript', 'C++'] },
  {
    name: 'LLMs & retrieval',
    items: ['RAG', 'ChromaDB', 'BM25 / TF-IDF', 'LangChain', 'LangGraph', 'Self-consistency voting', 'Prompt-injection guardrails'],
  },
  { name: 'Machine learning', items: ['scikit-learn', 'PyTorch', 'TensorFlow', 'Pandas', 'NumPy', 'Matplotlib'] },
  { name: 'Document AI', items: ['PaddleOCR', 'PyMuPDF', 'pdfplumber'] },
  { name: 'Evaluation', items: ['TruthfulQA', 'FEVER', 'HaluEval'] },
  { name: 'Backend & web', items: ['FastAPI', 'REST APIs', 'PostgreSQL (RLS, RBAC)', 'React', 'HTML & CSS'] },
  { name: 'Tools', items: ['Git & GitHub', 'Jupyter', 'VS Code', 'n8n'] },
];

export const achievements = [
  '1st Position Holder, BS Software Engineering, IMSciences',
  'HackerRank Orchestrate (Aug 2026): rank 626 of 1,983',
  'Generative AI, LLMs & Agents, Google Cloud',
  'AI Essentials, University of Pennsylvania (Coursera), 2026',
  'Supervised Learning with scikit-learn, DataCamp, 2026',
  'Intro to Machine Learning & Pandas, Kaggle Learn, 2026',
  'AI For Everyone, DeepLearning.AI, 2025',
  'Cisco Networking Academy Learn-A-Thon 2026',
  'HEC Digital Learning & Skills Enrichment Initiative (DLSEI) 3.0',
  'Hackathons: GDG DevFest Buildathon 2026, HEC Generative AI Hackathon',
];

export const contact = {
  heading: 'Let’s build something reliable.',
  email: 'bsse.243203624@imsciences.edu.pk',
  emailIsPlaceholder: false,
  blurb:
    'I’m open to AI/ML and software engineering internships, research collaborations and interesting problems. The fastest way to reach me is email.',
  socials: [
    { label: 'GitHub', href: GITHUB, icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abdulsamad-codes', icon: 'linkedin' },
  ] as { label: string; href: string; icon: 'github' | 'linkedin' | 'x' | 'email' | 'website' }[],
};

export const nav: Link[] = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];
