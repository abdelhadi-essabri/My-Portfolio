import AIChatButton from "./AIChatButton";
import { Github, Linkedin, Mail, Phone, Heart, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <>
      <footer className="footer-sa bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white pb-20">
        <div className="container mx-auto px-4 section-padding border-t border-gray-300 dark:border-gray-600 pt-16">
          <div className="contact-info">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Column 1: Logo Section */}
              <div className="logo-section text-center md:text-left">
                <a href="#" className="logo block mb-6">
                  <h2 className="text-3xl font-bold text-slate-700 dark:text-slate-300 relative mb-2">
                    A ∩ E
                    <span className="text-xs text-slate-500 dark:text-slate-400 absolute -top-1 -right-1">©</span>
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-1">Abdelhadi Essabri — Ingénieur IA & Machine Learning</p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Expert en IA Agentique, LLM, MLOps et Déploiement Scalable</p>
                  <div className="flex items-center justify-center md:justify-start mt-2">
                    <MapPin className="w-4 h-4 mr-1 text-slate-500" />
                    <p className="text-gray-600 dark:text-gray-300 text-sm">Marseille, France</p>
                  </div>
                </a>
              </div>
              
              {/* Column 2: Social Links */}
              <div className="social-section text-center">
                <h3 className="text-slate-600 dark:text-slate-400 text-sm font-medium uppercase tracking-wider mb-4">
                  Suivez-moi
                </h3>
                <div className="social-icon flex justify-center space-x-4">
                  <a 
                    href="https://github.com/abdelhadi-essabri" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gray-200 dark:bg-gray-700 hover:bg-slate-600 dark:hover:bg-slate-500 rounded-full flex items-center justify-center transition-colors duration-300 text-gray-700 dark:text-white"
                    aria-label="GitHub Profile"
                  >
                    <Github className="w-6 h-6" />
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/abdelhadi-essabri-9a962a196/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gray-200 dark:bg-gray-700 hover:bg-slate-600 dark:hover:bg-slate-500 rounded-full flex items-center justify-center transition-colors duration-300 text-gray-700 dark:text-white"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <a 
                    href="mailto:essabriabdelhadi28@gmail.com"
                    className="w-12 h-12 bg-gray-200 dark:bg-gray-700 hover:bg-slate-600 dark:hover:bg-slate-500 rounded-full flex items-center justify-center transition-colors duration-300 text-gray-700 dark:text-white"
                    aria-label="Email Contact"
                  >
                    <Mail className="w-6 h-6" />
                  </a>
                </div>
              </div>
              
              {/* Column 3: Contact Section */}
              <div className="contact-section text-center md:text-right">
                <h3 className="text-slate-600 dark:text-slate-400 text-sm font-medium uppercase tracking-wider mb-4">
                  Contact
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-center md:justify-end text-gray-700 dark:text-gray-200">
                    <Mail className="w-4 h-4 mr-2 text-slate-500 dark:text-slate-400" />
                    <p className="text-sm">essabriabdelhadi28@gmail.com</p>
                  </div>
                  <div className="flex items-center justify-center md:justify-end text-gray-700 dark:text-gray-200">
                    <Phone className="w-4 h-4 mr-2 text-slate-500 dark:text-slate-400" />
                    <p className="text-sm">07 74 10 44 00</p>
                  </div>
                  <div className="flex items-center justify-center md:justify-end text-gray-700 dark:text-gray-200">
                    <MapPin className="w-4 h-4 mr-2 text-slate-500 dark:text-slate-400" />
                    <p className="text-sm">Aix-Marseille Université</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Sub Footer */}
        <div className="sub-footer border-t border-gray-300 dark:border-gray-600 pt-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Copyright */}
              <div className="lg:col-span-8">
                <div className="copy text-gray-600 dark:text-gray-300 text-sm">
                  <p className="flex items-center justify-center lg:justify-start">
                    © 2025 
                    <Heart className="inline-block w-4 h-4 text-slate-500 dark:text-slate-400 mx-2" /> 
                    <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors font-medium">
                      Abdelhadi Essabri
                    </a>
                    . Tous droits réservés
                  </p>
                </div>
              </div>
              
              {/* Navigation Links */}
              <div className="lg:col-span-4 lg:text-right">
                <div className="links text-gray-600 dark:text-gray-300 text-sm flex flex-wrap justify-center lg:justify-end space-x-6">
                  <a href="/projects" className="hover:text-slate-600 dark:hover:text-slate-400 transition-colors font-medium">
                    Projets
                  </a>
                  <a href="/about" className="hover:text-slate-600 dark:hover:text-slate-400 transition-colors font-medium">
                    À propos
                  </a>
                  <a href="/contact" className="hover:text-slate-600 dark:hover:text-slate-400 transition-colors font-medium">
                    Contact
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      
      {/* AI Chat Button - Fixed at bottom */}
      <div className="fixed bottom-0 left-0 w-full bg-white dark:bg-gray-900">
        <AIChatButton />
      </div>
    </>
  );
}