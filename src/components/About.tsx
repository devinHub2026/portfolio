import { useStore } from '../store';
import { FadeIn } from './FadeIn';
import { Globe, Award } from 'lucide-react';

export const About = () => {
  const { lang } = useStore();

  const zhContent = {
    title: '关于我',
    intro: '我毕业于南昌大学（211）广告学专业，曾在4A体系服务地产巨头，后深耕小米生态链（70迈数字科技）。我不仅拥有丰富的广告策划与视觉表现能力，更懂得如何以敏锐的市场直觉，驱动科技产品走向大众视野。',
    edu: [
      {
        year: '2020.11 - 至今',
        title: '市场策划主管',
        org: '上海七十迈数字科技有限公司（小米生态链）',
        desc: '负责自研行车记录仪（A810、M800等）及米家安防/宠物（BW400/500、饮水机2等）国内及海外上市宣发。对接大咖、搭建4K内容平台，引入AIGC赋能营销。'
      },
      {
        year: '2014.09 - 2018.06',
        title: '本科 · 广告学',
        org: '南昌大学（211工程）',
        desc: 'GPA 3.6/4.0 (Top 20%)，荣获国家级及省校级奖项16项。主修品牌传播、广告创意、文案及视觉传达。'
      }
    ],
    skills: ['GTM项目统筹', 'TVC与平图品控', '跨界大咖营销', 'KOL与媒体公关', 'AIGC提效', '中英双语协同']
  };

  const enContent = {
    title: 'About Me',
    intro: 'I graduated from Nanchang University (211 Project) with an Advertising degree. Formerly serving real estate giants in the 4A system, I now specialize in the Xiaomi ecosystem (70mai Tech). I combine strong creative visual skills with acute market intuition to bring cutting-edge tech products to the mass market.',
    edu: [
      {
        year: 'Nov 2020 - Present',
        title: 'Marketing Planning Supervisor',
        org: '70mai Tech (Xiaomi Ecosystem)',
        desc: 'Led GTM and PR for self-developed dash cams (A810, M800) & Mijia Security/Pet products (BW400/500) globally. Collaborated with top-tier influencers, built the 4K content platform, and empowered marketing via AIGC.'
      },
      {
        year: 'Sep 2014 - Jun 2018',
        title: 'Bachelor of Advertising',
        org: 'Nanchang University (Project 211)',
        desc: 'GPA 3.6/4.0 (Top 20%). Achieved 16 national and provincial awards. Focused on brand communication, creative advertising, and visual design.'
      }
    ],
    skills: ['GTM Strategy', 'TVC & KV Quality Control', 'Cross-industry Marketing', 'KOL & PR', 'AIGC Workflow', 'Bilingual (EN/ZH)']
  };

  const t = lang === 'zh' ? zhContent : enContent;

  return (
    <section className="py-24 bg-black text-white border-t border-gray-900" id="about">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-3xl md:text-5xl font-light">{t.title}</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-gray-700 to-transparent" />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <FadeIn delay={0.2}>
              {/* 头像区域 */}
              <div className="mb-8 flex items-center gap-6">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-emerald-500 blur-md opacity-30 animate-pulse"></div>
                  {/* 使用一张具有科技职场质感的默认占位头像，用户后续可替换为自己的真实头像 */}
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                    alt="Profile Avatar" 
                    className="relative w-32 h-32 rounded-full border-2 border-emerald-500/50 object-cover z-10"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-medium tracking-wider">{lang === 'zh' ? '黄友情' : 'Youqing Huang'}</h3>
                  <p className="text-emerald-500 font-mono text-sm mt-1">{lang === 'zh' ? '市场策划主管 / GTM' : 'Marketing Supervisor / GTM'}</p>
                </div>
              </div>

              <p className="text-gray-400 leading-relaxed text-lg mb-8">
                {t.intro}
              </p>
              
              <div className="flex flex-wrap gap-3">
                {t.skills.map((skill, i) => (
                  <span key={i} className="px-4 py-2 border border-gray-800 rounded-full text-xs font-mono text-gray-300 hover:border-emerald-500 hover:text-emerald-400 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-12">
              <FadeIn delay={0.3}>
                <h3 className="text-xl font-light mb-8 text-gray-300 border-b border-gray-800 pb-2">{lang === 'zh' ? '工作与教育履历' : 'Experience & Education'}</h3>
              </FadeIn>
              {t.edu.map((item, i) => (
                <FadeIn key={i} delay={0.4 + (i * 0.1)}>
                  <div className="relative pl-8 before:absolute before:left-0 before:top-2 before:w-3 before:h-3 before:bg-emerald-500 before:rounded-full after:absolute after:left-[5px] after:top-6 after:w-0.5 after:h-full after:bg-gray-800 last:after:hidden">
                    <span className="text-emerald-500 font-mono text-sm tracking-widest">{item.year}</span>
                    <h3 className="text-2xl font-medium mt-2 mb-1">{item.title}</h3>
                    <h4 className="text-gray-500 text-sm mb-4 uppercase tracking-wide flex items-center gap-2">
                      {i === 0 ? <Globe size={14} /> : <Award size={14} />} {item.org}
                    </h4>
                    <p className="text-gray-400 leading-relaxed text-sm">
                      {item.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};