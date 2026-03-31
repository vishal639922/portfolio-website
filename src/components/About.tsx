import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-dark-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-ai-blue to-ai-purple mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-dark-card border border-dark-border rounded-2xl p-8 md:p-12 card-hover">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="text-center">
                <div className="relative inline-block">
                  <img 
                    src="/profile-photo.jpg" 
                    alt="Vishal Pal" 
                    className="w-64 h-64 rounded-full mx-auto border-4 border-gradient-to-r from-ai-blue to-ai-purple shadow-2xl"
                  />
                  <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-gradient-to-br from-ai-purple to-ai-cyan rounded-full flex items-center justify-center animate-pulse">
                    <span className="text-white font-bold text-xs text-center">AI/ML</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-white">
                  Passionate AI/ML Engineer
                </h3>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  I am a dedicated AI/ML Engineer specializing in deep learning, large language models, and healthcare AI applications. 
                  My journey in artificial intelligence has been driven by a passion for solving complex problems and creating 
                  intelligent systems that can make a meaningful impact on people's lives.
                </p>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  With expertise in machine learning frameworks like PyTorch and LangChain, I develop cutting-edge solutions 
                  that bridge the gap between research and practical applications. My focus areas include medical image analysis, 
                  natural language processing, and agentic AI systems.
                </p>
                
                <p className="text-gray-300 leading-relaxed">
                  I believe in the transformative power of AI to revolutionize healthcare and other critical industries, 
                  and I'm committed to pushing the boundaries of what's possible with artificial intelligence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
