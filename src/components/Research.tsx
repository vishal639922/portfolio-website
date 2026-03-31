import React from 'react';

const Research: React.FC = () => {
  const researchPapers = [
    {
      title: "Agentic AI Systems for Healthcare Automation",
      description: "Research on developing autonomous AI agents that can perform complex healthcare tasks including patient monitoring, diagnosis assistance, and treatment recommendations.",
      contributions: ["Lead Author", "System Architecture", "Experimental Design"],
      status: "In Review",
      gradient: "from-ai-blue to-blue-400"
    },
    {
      title: "Fine-Tuning Large Language Models for Medical Domain",
      description: "Comprehensive study on adapting pre-trained LLMs for medical applications through domain-specific fine-tuning techniques and prompt engineering strategies.",
      contributions: ["Co-Author", "Data Curation", "Model Training"],
      status: "Published",
      gradient: "from-ai-purple to-purple-400"
    },
    {
      title: "Neural Architecture Search for Medical Image Analysis",
      description: "Novel approach to automatically discover optimal neural network architectures for specific medical imaging tasks, reducing manual design effort.",
      contributions: ["Research Assistant", "Implementation", "Evaluation"],
      status: "Under Preparation",
      gradient: "from-ai-cyan to-cyan-400"
    }
  ];

  return (
    <section id="research" className="py-20 bg-gradient-to-b from-dark-card to-dark-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Research Publications</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-ai-blue to-ai-purple mx-auto"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Advancing the field of AI through cutting-edge research and innovation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {researchPapers.map((paper, index) => (
            <div 
              key={paper.title}
              className="bg-dark-bg border border-dark-border rounded-2xl p-6 card-hover relative overflow-hidden"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${paper.gradient} opacity-10 rounded-full -mr-12 -mt-12`}></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r ${paper.gradient} text-white`}>
                    {paper.status}
                  </span>
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${paper.gradient} flex items-center justify-center`}>
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                      <path fillRule="evenodd" d="M4 5a2 2 0 012-2 1 1 0 000 2H6a2 2 0 100 4h2a2 2 0 100-4h-.5a1 1 0 000-2H8a2 2 0 012-2h2a2 2 0 012 2v9a2 2 0 01-2 2H6a2 2 0 01-2-2V5z" clipRule="evenodd"/>
                    </svg>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-white mb-3">
                  {paper.title}
                </h3>
                
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {paper.description}
                </p>
                
                <div>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    Contributions
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {paper.contributions.map((contribution) => (
                      <span 
                        key={contribution}
                        className="px-2 py-1 text-xs rounded-full bg-gray-800 text-gray-300 border border-gray-700"
                      >
                        {contribution}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-4">
            <button className="px-6 py-3 bg-gradient-to-r from-ai-blue to-ai-purple rounded-full text-white font-medium hover:scale-105 transition-transform duration-300">
              View All Publications
            </button>
            <button className="px-6 py-3 border border-gray-600 rounded-full text-white font-medium hover:border-ai-blue hover:text-ai-blue transition-all duration-300">
              Google Scholar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Research;
