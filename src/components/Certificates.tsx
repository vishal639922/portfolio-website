import React, { useState } from 'react';

const Certificates: React.FC = () => {
  const [selectedCertificate, setSelectedCertificate] = useState<number | null>(null);

  const certificates = [
    {
      id: 1,
      title: "Research Certificate - Agentic AI Systems",
      description: "Certificate of recognition for research contributions in Agentic AI Systems for Healthcare Automation",
      image: "/certificate-1.png",
      category: "Research",
      date: "2024",
      gradient: "from-ai-blue to-blue-400"
    },
    {
      id: 2,
      title: "Research Certificate - LLM Fine-Tuning",
      description: "Certificate of excellence for research work on Large Language Model Fine-Tuning for Medical Domain",
      image: "/certificate-2.png",
      category: "Research",
      date: "2024",
      gradient: "from-ai-purple to-purple-400"
    }
  ];

  return (
    <section id="certificates" className="py-20 bg-dark-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Research Certificates</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-ai-blue to-ai-purple mx-auto"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Recognition for research contributions in Artificial Intelligence and Machine Learning
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certificates.map((certificate, index) => (
            <div 
              key={certificate.id}
              className="bg-dark-bg border border-dark-border rounded-2xl overflow-hidden card-hover group cursor-pointer"
              onClick={() => setSelectedCertificate(selectedCertificate === certificate.id ? null : certificate.id)}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className={`h-2 bg-gradient-to-r ${certificate.gradient}`}></div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r ${certificate.gradient} text-white`}>
                    {certificate.category}
                  </span>
                  <span className="text-gray-400 text-sm">{certificate.date}</span>
                </div>

                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-ai-blue transition-colors duration-300">
                  {certificate.title}
                </h3>
                
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {certificate.description}
                </p>

                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img 
                    src={certificate.image}
                    alt={certificate.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <button className={`w-full py-2 px-4 rounded-lg border border-gray-600 text-gray-300 text-sm font-medium hover:border-ai-blue hover:text-ai-blue transition-all duration-300`}>
                  {selectedCertificate === certificate.id ? 'Hide Details' : 'View Certificate'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {selectedCertificate && (
          <div className="mt-12 max-w-4xl mx-auto">
            <div className="bg-dark-bg border border-dark-border rounded-2xl p-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-semibold text-white mb-2">
                  {certificates.find(c => c.id === selectedCertificate)?.title}
                </h3>
                <p className="text-gray-400">
                  Click the certificate images above to view full size
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {certificates.filter(c => c.id === selectedCertificate).map(cert => (
                  <div key={cert.id} className="space-y-4">
                    <img 
                      src={cert.image}
                      alt={cert.title}
                      className="w-full rounded-lg shadow-xl"
                    />
                    <div className="text-center">
                      <a 
                        href={cert.image}
                        download={`certificate-${cert.id}.png`}
                        className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-ai-blue to-ai-purple rounded-full text-white text-sm font-medium hover:scale-105 transition-transform duration-300"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        <span>Download Certificate</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Certificates;
