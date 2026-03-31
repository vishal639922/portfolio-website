import React from 'react';

const Hero: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-ai-blue/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-ai-purple/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-ai-cyan/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">Vishal Pal</span>
            </h1>
            
            <div className="text-xl md:text-2xl text-gray-300 mb-8 animate-slide-up">
              <span className="inline-block">AI/ML Engineer</span>
              <span className="mx-2 text-ai-blue">|</span>
              <span className="inline-block">Deep Learning</span>
              <span className="mx-2 text-ai-purple">|</span>
              <span className="inline-block">LLMs</span>
              <span className="mx-2 text-ai-cyan">|</span>
              <span className="inline-block">Healthcare AI</span>
            </div>

            <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto lg:mx-0 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Building intelligent systems that transform healthcare through cutting-edge machine learning and artificial intelligence
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <button 
                onClick={() => scrollToSection('projects')}
                className="px-8 py-4 bg-gradient-to-r from-ai-blue to-ai-purple rounded-full text-white font-semibold hover:scale-105 transition-all duration-300 animate-glow"
              >
                View Projects
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 border border-gray-600 rounded-full text-white font-semibold hover:border-ai-blue hover:text-ai-blue transition-all duration-300"
              >
                Get In Touch
              </button>
            </div>
          </div>

          <div className="flex-shrink-0 animate-float">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-gradient-to-r from-ai-blue to-ai-purple shadow-2xl">
                <img 
                  src="/profile-photo.jpg" 
                  alt="Vishal Pal" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-ai-purple to-ai-cyan rounded-full flex items-center justify-center animate-pulse">
                <span className="text-white font-bold text-sm text-center">AI/ML<br/>Engineer</span>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-600 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
