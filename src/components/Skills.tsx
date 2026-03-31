import React from 'react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: "Machine Learning",
      skills: ["Scikit-learn", "TensorFlow", "NumPy", "Pandas", "Data Preprocessing", "Feature Engineering", "Model Evaluation", "Cross-validation", "Ensemble Methods", "Random Forest", "SVM", "Decision Trees"],
      color: "from-ai-blue to-blue-400"
    },
    {
      title: "Deep Learning", 
      skills: ["PyTorch", "CNNs", "RNNs", "Transformers", "Neural Networks", "Computer Vision", "NLP", "Transfer Learning", "Model Optimization", "TensorFlow Lite", "ONNX", "Model Deployment"],
      color: "from-ai-purple to-purple-400"
    },
    {
      title: "Large Language Models",
      skills: ["GPT Models", "BERT", "Fine-tuning", "Prompt Engineering", "LangChain", "Vector Databases", "Embeddings", "Tokenization", "Model Training", "Inference Optimization", "RAG", "LLM Ops"],
      color: "from-ai-cyan to-cyan-400"
    },
    {
      title: "Programming & Tools",
      skills: ["Python", "TypeScript", "JavaScript", "React", "Node.js", "Git", "Docker", "AWS", "Azure", "FastAPI", "SQL", "MongoDB", "REST APIs", "CI/CD", "Linux"],
      color: "from-green-500 to-emerald-400"
    },
    {
      title: "Healthcare AI",
      skills: ["Medical Imaging", "DICOM", "HIPAA Compliance", "Clinical Data", "Healthcare Analytics", "Predictive Modeling", "Drug Discovery", "Bioinformatics", "Electronic Health Records", "Medical NLP"],
      color: "from-red-500 to-pink-400"
    },
    {
      title: "Data Science",
      skills: ["Data Analysis", "Statistical Analysis", "Data Visualization", "EDA", "Hypothesis Testing", "A/B Testing", "Time Series", "Regression", "Classification", "Clustering", "Dimensionality Reduction"],
      color: "from-yellow-500 to-orange-400"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-dark-bg to-dark-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Technical Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-ai-blue to-ai-purple mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {skillCategories.map((category, index) => (
            <div 
              key={category.title}
              className="bg-dark-bg border border-dark-border rounded-2xl p-8 card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${category.color} text-white font-semibold mb-6`}>
                {category.title}
              </div>
              
              <div className="grid grid-cols-3 gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skill}
                    className="flex items-center space-x-2 text-gray-300"
                    style={{ animationDelay: `${(index * 0.1) + (skillIndex * 0.05)}s` }}
                  >
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`}></div>
                    <span className="text-sm">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 px-6 py-3 bg-gradient-to-r from-ai-blue/20 to-ai-purple/20 border border-ai-blue/30 rounded-full">
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-ai-blue rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-ai-purple rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="w-3 h-3 bg-ai-cyan rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
            <span className="text-gray-300 text-sm">Continuously expanding skillset</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
