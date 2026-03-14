import { useStore } from './store';
import { useAuthStore } from './authStore';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Login } from './components/Login';
import { Languages } from 'lucide-react';
import './index.css';

function App() {
  const { lang, toggleLang } = useStore();
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <div className="bg-black min-h-screen text-white selection:bg-emerald-500 selection:text-black">
      {/* 导航栏与多语言切换 */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-lg border-b border-white/5 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-xl tracking-[0.2em] font-light uppercase">
            HUANG<span className="font-bold">YQ.</span>
          </div>
          <button 
            onClick={toggleLang}
            className="flex items-center gap-2 text-sm uppercase tracking-widest hover:text-emerald-400 transition-colors"
          >
            <Languages size={18} />
            {lang === 'zh' ? 'EN' : '中文'}
          </button>
        </div>
      </nav>

      <main>
        <Hero />
        <About />
        <Projects />
      </main>

      <footer className="py-12 bg-black border-t border-gray-900 text-center">
        <div className="text-gray-500 text-sm font-mono tracking-widest uppercase">
          {lang === 'zh' ? '© 2026 黄友情. 期待在科技行业共创非凡。' : '© 2026 Youqing Huang. Ready to build the extraordinary.'}
        </div>
        <div className="mt-4 flex justify-center gap-6 text-gray-400">
          <a href="mailto:2464686132@qq.com" className="hover:text-emerald-400 transition-colors">
            2464686132@qq.com
          </a>
          <span className="text-gray-800">|</span>
          <span className="font-mono">158 7062 1206</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
