export const profile = {
  name: 'Ashithosh Chintala', role: 'AI/ML Engineer & Data Analyst', location: 'Hyderabad, India',
  email: 'ashithoshchintala111@gmail.com', phone: '+91 8019109347', phoneHref: 'tel:+918019109347',
  github: 'https://github.com/ashithoshchintala', linkedin: 'https://www.linkedin.com/in/ashithosh-chintala-b386a827b/',
  leetcode: 'https://leetcode.com/u/ashchin11/', resume: '/Ashithosh-Chintala-Resume.pdf',
};
export interface Project { id: string; category: string; title: string; description: string; method: string; outcome: string; tags: string[]; github: string; publication?: string }
export const projects: Project[] = [
  { id: 'sound', category: 'Deep learning / Audio research', title: 'Finding the signal in the noise.', description: 'Noise-resilient environmental sound classification with a Time–Frequency Attention DNN.', method: 'Combined Time-Frequency and Framewise Self-Attention with EfficientNetV2, using GradCAM++ to interpret what the model attends to.', outcome: '93.02% accuracy on UrbanSound8K, with a reported 2–3% improvement over existing methods.', tags: ['TensorFlow', 'EfficientNetV2', 'GradCAM++'], github: 'https://github.com/ashithoshchintala/Enivornmental-Sound-classification-using-DNN-and-Gradcam--', publication: 'https://doi.org/10.1109/ICCES63552.2024.10859684' },
  { id: 'rag', category: 'NLP / LLM applications', title: 'A conversation with your documents.', description: 'A Multi-PDF RAG Chatbot for semantic search and context-aware questions across uploaded PDFs.', method: 'Extracted content with PyPDF and EasyOCR, embedded it with Sentence Transformers, and used FAISS retrieval to provide context for Gemini answers.', outcome: 'Brings multi-document retrieval and answer generation into a Streamlit interface.', tags: ['Python', 'FAISS', 'Sentence Transformers', 'Gemini', 'Streamlit'], github: 'https://github.com/ashithoshchintala/MultiPDF-Chatbot-RAG' },
  { id: 'medical', category: 'Computer vision / Optimization', title: 'Making low-contrast images clearer.', description: 'Adaptive Genetic Algorithm for Medical Image Enhancement (AGAHE).', method: 'Developed genetic-algorithm-driven histogram equalization to enhance low-contrast medical images, including MRI scans.', outcome: 'Evaluated image quality through PSNR, entropy, and SSIM. Published at IEEE ICSCSS 2025.', tags: ['Python', 'Genetic algorithms', 'Image processing'], github: 'https://github.com/ashithoshchintala/Enhancing-medical-image-through-adaptive-genetic-algorithm', publication: 'https://doi.org/10.1109/ICSCSS64956.2025.11500686' },
];
export const experiences = [
  { company: 'Neduor', role: 'Co-Founder', period: 'Present', location: 'Building in progress', description: 'Co-founding Neduor, an enterprise SaaS platform that is currently under active development.', highlights: ['Co-founder of Neduor, an enterprise SaaS product, building it from the ground up.', 'Working across product direction and the data and AI capabilities behind the platform.'], tags: ['SaaS', 'Enterprise', 'Co-founder', 'Building'] },
  { company: 'Xylofy AI', role: 'AI Data Analyst Intern', period: 'Apr 2026 — May 2026', location: 'India', description: 'Applied machine learning to fraud, churn, and customer sentiment in an AI-native analytics platform.', highlights: ['Built a LightGBM + SMOTE fraud detection system with 92%+ precision and SHAP explainability. Integrated a live Streamlit dashboard, reducing manual risk review time by approximately 40%.', 'Developed XGBoost and Random Forest risk-tier models across 50,000+ telecom customer records, improving churn identification accuracy by 18%.', 'Analyzed 4,984 customer reviews with TextBlob, identifying three critical service failure patterns that informed product decisions.'], tags: ['LightGBM', 'SHAP', 'XGBoost', 'Streamlit'] },
  { company: 'Outlier AI', role: 'Math Expert AI Trainer', period: 'Nov 2024 — May 2025', location: 'Freelance · Remote', description: 'Contributed mathematical reasoning and quality assurance to AI model training and evaluation.', highlights: ['Completed 50+ hours of AI training and mathematical reasoning tasks across model evaluation, quality assurance, and data annotation initiatives.'], tags: ['Mathematical reasoning', 'Model evaluation', 'Data annotation'] },
];
export const publications = [
  { title: 'Time-Frequency and Framewise Self-Attention-Based DNN with GradCAM++ for Noise-Resilient Environmental Sound Classification', venue: 'IEEE Xplore · ICCES 2024', year: '2024', doi: '10.1109/ICCES63552.2024.10859684', project: 'sound' },
  { title: 'Enhancing Medical Images through Adaptive Genetic Algorithm-driven Histogram Equalization', venue: 'IEEE Xplore · ICSCSS 2025', year: '2025', doi: '10.1109/ICSCSS64956.2025.11500686', project: 'medical' },
];
export const capabilities = [
  { title: 'Predictive modeling & XAI', description: 'From risk scoring to understanding model decisions.', tools: 'TensorFlow, Scikit-learn, XGBoost, LightGBM, Random Forest, SHAP, SMOTE, EfficientNetV2, OpenCV' },
  { title: 'Language models & retrieval', description: 'Connecting documents, search, and contextual answers.', tools: 'Gemini API, LangChain, Sentence Transformers, RAG, FAISS, EasyOCR' },
  { title: 'Analytics & visualization', description: 'Turning datasets into insights people can work with.', tools: 'Pandas, NumPy, Matplotlib, Seaborn, Streamlit, Power BI, Jupyter, MySQL' },
  { title: 'Programming & tools', description: 'The foundations behind models and applications.', tools: 'Python, SQL, C, C++, AWS S3, AWS EC2, GitHub, Git Bash' },
];
export const education = [
  { degree: 'M.Tech · Artificial Intelligence & Data Science', school: 'Indian Institute of Technology, Patna', period: 'Mar 2026 — Present', detail: 'Hybrid program · Currently pursuing' },
  { degree: 'B.Tech · Computer Science & Engineering', school: 'SRM Institute of Science and Technology', period: '2021 — 2025', detail: 'Kattankulathur, Chennai · GPA 8.5' },
];
export const keyImpact = [
  { value: '92%+', label: 'Precision', source: 'Xylofy AI', detail: 'LightGBM + SMOTE fraud detection system with SHAP explainability, live in a Streamlit dashboard.' },
  { value: '~40%', label: 'Faster risk review', source: 'Xylofy AI', detail: 'Fraud dashboard integration cut manual review workload significantly.' },
  { value: '18%', label: 'Better churn identification', source: 'Xylofy AI', detail: 'XGBoost / Random Forest risk-tier segmentation across 50,000+ telecom records.' },
  { value: '93.02%', label: 'Accuracy', source: 'Sound classification', detail: 'Attention-based DNN outperformed existing methods by 2–3% on UrbanSound8K.' },
];
