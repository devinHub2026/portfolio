import { useStore } from '../store';
import { motion } from 'framer-motion';

export const Hero = () => {
  const { lang } = useStore();

  const dict = {
    zh: {
      tag: "品牌营销 · GTM操盘 · 科技数码",
      title: "塑造科技品位，",
      title2: "驱动市场增长。",
      desc: "我是黄友情（Youqing Huang），曾任小米生态链（70迈）市场策划主管，主导11款S级新品上市及宣发。",
      cta: "了解项目案例",
      stats: [
        { label: 'S级新品操盘', val: '11+' },
        { label: '优质图素统筹', val: '1000+' },
        { label: '核心营销策划', val: '52+' }
      ]
    },
    en: {
      tag: "Brand Marketing · GTM Expert · Tech & Digital",
      title: "Shaping Tech Aesthetics,",
      title2: "Driving Market Growth.",
      desc: "I am Youqing Huang, former Marketing Planning Supervisor at 70mai (Xiaomi Ecosystem), leading the GTM launch of 11+ S-tier products.",
      cta: "View Projects",
      stats: [
        { label: 'S-Tier Launches', val: '11+' },
        { label: 'Creative Assets', val: '1000+' },
        { label: 'Core Campaigns', val: '52+' }
      ]
    }
  };

  const t = dict[lang];

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black text-white">
      {/* 科技感背景 */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900 via-black to-black opacity-80" />
      <motion.div 
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")' }}
      />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-emerald-500 font-mono text-sm md:text-base mb-6 tracking-widest uppercase"
        >
          {t.tag}
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold leading-tight mb-6"
        >
          {t.title} <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">{t.title2}</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          {t.desc}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-16"
        >
          <a href="#projects" className="bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-gray-200 transition-colors">
            {t.cta}
          </a>
        </motion.div>

        {/* 关键数据 */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="grid grid-cols-3 gap-4 md:gap-12 max-w-3xl mx-auto border-t border-gray-800 pt-8"
        >
          {t.stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-light text-white mb-2">{stat.val}</div>
              <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};