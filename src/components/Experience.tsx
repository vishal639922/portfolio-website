import React from 'react';

const Experience: React.FC = () => {
  const experiences = [
    {
      title: "IT Support Intern",
      company: "Tech Solutions Inc.",
      period: "Summer 2023",
      location: "Remote",
      responsibilities: [
        "Provided technical support to over 500+ employees",
        "Managed and maintained IT infrastructure including servers and networks",
        "Assisted in the implementation of new software systems and workflows",
        "Created documentation and training materials for new technologies",
        "Collaborated with development teams to troubleshoot system issues"
      ],
      achievements: [
        "Reduced ticket resolution time by 30%",
        "Implemented automated monitoring system",
        "Received 95% positive feedback from users"
      ],
      gradient: "from-ai-blue to-blue-400"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-dark-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Professional Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-ai-blue to-ai-purple mx-auto"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Building expertise through hands-on industry experience
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div 
              key={exp.title}
              className="bg-dark-card border border-dark-border rounded-2xl p-8 mb-8 card-hover relative"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${exp.gradient} rounded-l-2xl`}></div>
              
              <div className="ml-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-semibold text-white mb-2">
                      {exp.title}
                    </h3>
                    <div className="flex items-center space-x-4 text-gray-300">
                      <span className="font-medium">{exp.company}</span>
                      <span className="text-gray-500">•</span>
                      <span>{exp.location}</span>
                    </div>
                  </div>
                  
                  <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${exp.gradient} text-white font-semibold mt-4 md:mt-0`}>
                    {exp.period}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                      Key Responsibilities
                    </h4>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((responsibility, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${exp.gradient} mt-2 flex-shrink-0`}></div>
                          <span className="text-gray-300 text-sm">{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                      Key Achievements
                    </h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${exp.gradient} mt-2 flex-shrink-0`}></div>
                          <span className="text-gray-300 text-sm">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-dark-border">
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 text-xs rounded-full bg-gray-800 text-gray-300 border border-gray-700">
                      Technical Support
                    </span>
                    <span className="px-3 py-1 text-xs rounded-full bg-gray-800 text-gray-300 border border-gray-700">
                      Network Management
                    </span>
                    <span className="px-3 py-1 text-xs rounded-full bg-gray-800 text-gray-300 border border-gray-700">
                      Problem Solving
                    </span>
                    <span className="px-3 py-1 text-xs rounded-full bg-gray-800 text-gray-300 border border-gray-700">
                      Documentation
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 border border-gray-600 rounded-full text-white font-medium hover:border-ai-blue hover:text-ai-blue transition-all duration-300">
            Download Resume
          </button>
        </div>
      </div>
    </section>
  );
};

export default Experience;
