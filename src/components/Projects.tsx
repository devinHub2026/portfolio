import { useState } from 'react';
import { useStore } from '../store';
import { FadeIn } from './FadeIn';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Layers } from 'lucide-react';

export const Projects = () => {
  const { lang } = useStore();
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const projects = [
    {
      id: 'xiaomi',
      img: '/assets/projects/slide_6_img_1.png',
      fallbackImg: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      tag: '01 · 小米业务线',
      title: lang === 'zh' ? '智能宠物与智能安防' : 'Xiaomi Security & Smart Pet',
      desc: lang === 'zh' 
        ? '负责产品：智能宠物、智能安防。小米业务线市场对接（含产品站及宣发），推进米家新品国内/海外上市。' 
        : 'Responsible for Smart Pet & Security devices. Handled GTM, PR, and product site builds for domestic & global launches.',
      details: lang === 'zh' ? [
        '【智能宠物】为人宠智能生活提供服务。主导小米智能宠物喂食器2（国内/海外）、小米智能宠物饮水机2（国内/海外）等爆品宣发上市。',
        '【智能安防】满足家庭室内户外全方位的安全监控需求。负责海外线（BW300、BW400 Pro、BW500）及国内线（BW500、小米智能猫眼2）的上市与推广。',
        '【工作内容】全链路对接小米业务线市场部，输出产品创意策划案、上市排期表、推进执行落地。把控从0到1的产品包装与核心卖点提炼。'
      ] : [
        '[Smart Pet] Promoted smart living for pets. Launched Xiaomi Smart Pet Feeder 2 and Pet Fountain 2 globally.',
        '[Smart Security] Fulfilled omni-directional home security needs. Handled overseas (BW300, BW400 Pro, BW500) and domestic (BW500, Smart Doorbell 2) product launches.',
        '[Core Duties] Full-cycle liaison with Xiaomi Marketing. Delivered creative proposals, launch schedules, and key visual packaging from 0 to 1.'
      ],
      gallery: [
        '/assets/projects/slide_5_img_1.png', // 喂食器2
        '/assets/projects/slide_6_img_1.png', // 猫眼2
        '/assets/projects/slide_7_img_1.png', // BW400
        '/assets/projects/slide_9_img_1.png', // 饮水机2
        '/assets/projects/slide_10_img_3.png',// 市场宣发
        '/assets/projects/slide_8_img_1.png'  // BW500
      ]
    },
    {
      id: '70mai',
      img: '/assets/projects/slide_26_img_1.png',
      fallbackImg: 'https://images.unsplash.com/photo-1550525811-e5869dd03032?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      tag: '02 · 70迈自研产品业务线',
      title: lang === 'zh' ? '自研车载与储能生态' : '70mai Self-developed Eco',
      desc: lang === 'zh'
        ? '负责自研产品线（车载、储能）上市物料统筹与传播；牵手大咖进行联合宣发；官网运营及企业IP营销。'
        : 'Led asset production and PR for self-developed lines (Automotive & Energy Storage). Managed co-branding, web ops, and IP marketing.',
      details: lang === 'zh' ? [
        '【产品/内容策划】负责A810、M800、M300、X800/X200等产品上市的物料统筹与官方素材产出。产出核心策划案52份，图素1000+，长视频16则+。A810/M800业内4K排名第一。',
        '【联合宣发】围绕产品力进行专题策划推广。与数字尾巴合作《云南色彩之旅》、中关村在线《南疆行》。接洽国家地理、影像大咖陈荣辉（贡献PV 1000W+），拉升产品溢价。',
        '【官网运营】从策划、设计到开发深度参与国内官网建设，首创搭建4K内容平台展现优质影像素材。',
        '【IP营销】营销资源创新协作，将企业IP（MaiX）与产品线深度绑定，实现跨圈层传播。'
      ] : [
        '[Content Planning] Managed launch assets for A810, M800, M300, X800. Delivered 52 core plans, 1000+ visuals, 16+ videos. A810/M800 ranked No.1 in 4K segment.',
        '[Co-branding PR] Led "Yunnan Color Journey" (dgtle) & "Xinjiang Epic Ride" (ZOL). Collaborated with National Geo and Master Photographer Chen Ronghui (10M+ PV).',
        '[Web Ops] Deeply involved in 70mai website development. Pioneered the 4K video platform for premium footage showcase.',
        '[IP Marketing] Innovatively integrated corporate IP (MaiX) with product marketing for cross-circle engagement.'
      ],
      gallery: [
        '/assets/projects/slide_14_img_1.png', // A810 & M800
        '/assets/projects/slide_24_img_1.png', // M300
        '/assets/projects/slide_29_img_1.png', // 摄影项目合作
        '/assets/projects/slide_30_img_1.jpg', // 色彩之旅
        '/assets/projects/slide_16_img_1.png', // 策划案
        '/assets/projects/slide_18_img_1.jpg'  // 产品图渲染实拍
      ]
    },
    {
      id: 'tvc',
      img: '/assets/projects/slide_37_img_1.png',
      fallbackImg: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      tag: '03 · 广告TVC',
      title: lang === 'zh' ? '视频策划与TVC制作' : 'Commercial TVC Production',
      desc: lang === 'zh'
        ? '深度的视频策划与TVC制作经验。服务地产及科技客户，精准提炼卖点并落地高质感影视级商业片。'
        : 'In-depth video planning and TVC production experience. Served real estate and tech clients, delivering premium commercial films.',
      details: lang === 'zh' ? [
        '【影视策划方案撰写】服务地产巨头（万科、中建、碧桂园、华侨城等）。对甲方核心卖点进行深度包装，提出核心创意并凝练影片主题。',
        '【制作把控与统筹】对接顺动国际广告公司等顶级供应商。结合宣传需求策划影视剧本及脚本方案，全流程跟进前期拍摄与后期特效呈现。',
        '【提案与竞标】具备出色的全案策划与讲标能力，深度参与并拿下多项百万级视频广告提案竞标。'
      ] : [
        '[TVC Planning] Served giants like Vanke, CSCEC, Country Garden, and OCT. Packaged core selling points, proposed central creatives, and defined themes.',
        '[Production Control] Collaborated with top-tier vendors (e.g., Shundong Intl). Managed scriptwriting, shooting schedules, and post-production VFX.',
        '[Pitching Bids] Strong presentation skills. Actively participated and won multiple million-dollar commercial pitch biddings.'
      ],
      gallery: [
        '/assets/projects/slide_38_img_1.png',
        '/assets/projects/slide_39_img_1.png',
        '/assets/projects/slide_41_img_1.png',
        '/assets/projects/slide_21_img_2.png'
      ]
    }
  ];

  return (
    <section id="projects" className="py-24 bg-[#0a0a0a] text-white">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-light mb-4">
              {lang === 'zh' ? '项目案例与战绩' : 'Case Studies & Achievements'}
            </h2>
            <div className="h-px w-24 bg-emerald-500" />
            <p className="mt-4 text-gray-500">
              {lang === 'zh' ? '全面覆盖小米业务线、70迈自研业务线及商业广告TVC的三大核心板块' : 'Covering Xiaomi Ecosystem, 70mai Self-developed lines, and Commercial TVCs.'}
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <FadeIn key={idx} delay={idx * 0.1} yOffset={30}>
              <div 
                onClick={() => setSelectedIdx(idx)}
                className="group relative overflow-hidden rounded-2xl bg-[#111] hover:bg-[#1a1a1a] transition-all duration-300 border border-gray-800 hover:border-emerald-500/50 cursor-pointer h-full flex flex-col"
              >
                <div className="h-60 overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-all z-10"/>
                  <img src={proj.img} alt={proj.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out" 
                    onError={(e) => { (e.target as HTMLImageElement).src = proj.fallbackImg; }} 
                  />
                  <span className="absolute top-4 left-4 z-20 bg-emerald-500/90 backdrop-blur-md px-3 py-1 text-xs text-black font-bold rounded-full uppercase tracking-wider">
                    {proj.tag}
                  </span>
                </div>
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-medium mb-4 leading-snug">{proj.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                      {proj.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-500 text-sm font-medium tracking-wide group-hover:translate-x-2 transition-transform">
                    {lang === 'zh' ? '查看详情与图素' : 'View Details & Gallery'} <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* 详情弹窗 (Modal) */}
        <AnimatePresence>
          {selectedIdx !== null && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
              onClick={() => setSelectedIdx(null)}
            >
              <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="bg-[#111] border border-gray-800 rounded-2xl max-w-4xl w-full max-h-[85vh] overflow-y-auto shadow-2xl relative"
                onClick={e => e.stopPropagation()}
              >
                <button 
                  onClick={() => setSelectedIdx(null)}
                  className="absolute top-4 right-4 z-20 bg-black/50 p-2 rounded-full hover:bg-white/10 transition-colors"
                >
                  <X size={20} className="text-gray-300" />
                </button>
                
                <div className="h-80 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent z-10" />
                  <img src={projects[selectedIdx].img} className="w-full h-full object-cover" alt="Detail cover" 
                    onError={(e) => { (e.target as HTMLImageElement).src = projects[selectedIdx].fallbackImg; }} 
                  />
                  <span className="absolute bottom-6 left-8 z-20 text-emerald-400 font-mono text-sm tracking-widest bg-black/50 px-3 py-1 rounded-full backdrop-blur-sm">
                    {projects[selectedIdx].tag}
                  </span>
                </div>
                
                <div className="px-8 pb-10">
                  <div className="flex items-center gap-3 mb-6">
                    <Layers className="text-emerald-500" size={28} />
                    <h3 className="text-3xl font-medium">{projects[selectedIdx].title}</h3>
                  </div>
                  
                  <div className="space-y-4 mb-10">
                    {projects[selectedIdx].details.map((point, i) => (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + (i * 0.1) }}
                        key={i} 
                        className="bg-[#1a1a1a] p-5 rounded-xl border border-gray-800/50 hover:border-gray-600 transition-colors"
                      >
                        <p className="text-gray-300 text-[15px] leading-relaxed">{point}</p>
                      </motion.div>
                    ))}
                  </div>

                  {/* 图素画廊区 */}
                  <div className="pt-8 border-t border-gray-800">
                    <h4 className="text-xl font-medium mb-6 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span> 
                      {lang === 'zh' ? '案例原始图素展示' : 'Original Case Visuals'}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {projects[selectedIdx].gallery.map((imgSrc, j) => (
                        <div key={j} className="rounded-lg overflow-hidden border border-gray-800 group relative bg-black flex items-center justify-center">
                          <img 
                            src={imgSrc} 
                            alt={`Gallery image ${j + 1}`} 
                            className="w-full object-cover h-40 transition-transform duration-500 group-hover:scale-110"
                            onError={(e) => { (e.target as HTMLImageElement).src = projects[selectedIdx].fallbackImg; }} 
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};