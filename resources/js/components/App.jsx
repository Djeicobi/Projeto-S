import React, { useState, useEffect } from 'react';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    // Verificar preferência salva ou do sistema
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
      setDarkMode(savedTheme === 'dark');
    } else {
      setDarkMode(systemPrefersDark);
    }
  }, []);

  useEffect(() => {
    // Aplicar tema ao DOM
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-amber-50' : 'bg-amber-50 text-gray-900'}`}>
      <header className="border-b border-gray-700 py-4 px-6">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">SocialSphere</h1>
          
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition"
            aria-label="Alternar tema"
          >
            {darkMode ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
          </button>
        </div>
      </header>

      <main className="container mx-auto py-8 px-4">
        <div className="max-w-3xl mx-auto">
          <div className={`p-6 rounded-lg shadow-lg mb-8 ${darkMode ? 'bg-gray-800' : 'bg-amber-100'}`}>
            <h2 className="text-xl font-bold mb-4">Bem-vindo ao SocialSphere!</h2>
            <p className="mb-4">Sua nova rede social para conexões autênticas.</p>
            <button className={`px-4 py-2 rounded-md transition ${darkMode ? 'bg-purple-600 hover:bg-purple-700' : 'bg-amber-600 hover:bg-amber-700'} text-white`}>
              Comece agora
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className={`p-4 rounded-lg shadow ${darkMode ? 'bg-gray-800' : 'bg-amber-100'}`}>
                <div className="flex items-center mb-3">
                  <div className={`border-2 border-dashed rounded-full w-12 h-12 ${darkMode ? 'bg-gray-700' : 'bg-amber-200'}`} />
                  <div className="ml-3">
                    <div className="font-medium">Usuário {item}</div>
                    <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-amber-700'}`}>@usuario{item}</div>
                  </div>
                </div>
                <p className={darkMode ? 'text-gray-300' : 'text-amber-800'}>
                  Esta é uma demonstração de postagem na sua nova rede social...
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="py-6 border-t border-gray-700">
        <div className="container mx-auto text-center text-sm">
          © {new Date().getFullYear()} SocialSphere - Conectando pessoas
        </div>
      </footer>
    </div>
  );
}