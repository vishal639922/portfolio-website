import React from 'react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: "Medical Image Reconstruction",
      description: "Developed a deep learning system using CNNs to reconstruct high-quality medical images from low-resolution scans. The model achieved 94% accuracy in enhancing MRI images while preserving critical diagnostic information.",
      technologies: ["PyTorch", "CNNs", "Medical Imaging", "Python", "OpenCV"],
      highlights: ["94% accuracy improvement", "Real-time processing", "HIPAA compliant"],
      gradient: "from-ai-blue to-blue-400"
    },
    {
      title: "LLM Chatbot Assistant",
      description: "Built an intelligent conversational AI using LangChain and GPT models to provide personalized assistance. The system includes context awareness, memory management, and integration with external APIs.",
      technologies: ["LangChain", "GPT-4", "Vector Databases", "Python", "FastAPI"],
      highlights: ["Context-aware responses", "Multi-turn conversations", "API integration"],
      gradient: "from-ai-purple to-purple-400"
    },
    {
      title: "Whisper AI Voice System",
      description: "Implemented an end-to-end speech recognition and synthesis system using OpenAI's Whisper model. The system transcribes audio with 98% accuracy and generates natural-sounding voice responses.",
      technologies: ["Whisper", "Speech Recognition", "NLP", "PyTorch", "React"],
      highlights: ["98% transcription accuracy", "Real-time processing", "Multi-language support"],
      gradient: "from-ai-cyan to-cyan-400"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-dark-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-ai-blue to-ai-purple mx-auto"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Showcasing innovative AI/ML solutions that solve real-world problems
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className="bg-dark-bg border border-dark-border rounded-2xl overflow-hidden card-hover"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-3">
                  {project.title}
                </h3>
                
                <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    Key Achievements
                  </h4>
                  <div className="space-y-1">
                    {project.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.gradient}`}></div>
                        <span className="text-xs text-gray-300">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span 
                        key={tech}
                        className={`px-2 py-1 text-xs rounded-full bg-gradient-to-r ${project.gradient} bg-opacity-20 border border-opacity-30 text-gray-300`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 border border-gray-600 rounded-full text-white font-medium hover:border-ai-blue hover:text-ai-blue transition-all duration-300">
            View More Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
