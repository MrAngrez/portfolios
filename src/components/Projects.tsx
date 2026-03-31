"use client";

import { motion } from "framer-motion";

const experiences = [
  { id: "01", title: "Giglabz Pvt Ltd", role: "Senior iOS Engineer", duration: "Feb 2025 – Present", desc: "Designed premium fintech architecture using MVVM, Swift Concurrency, and Combine, reducing callback complexity and client change requests.", tags: ["Swift", "Combine", "UIKit"] },
  { id: "02", title: "DashDrop", role: "Senior iOS Engineer", duration: "Aug 2024 – Dec 2024", desc: "Built real-time live-streaming & chat features. Unified data flows with RxSwift and Firebase for maximum playback stability.", tags: ["RxSwift", "Firebase", "Real-time"] },
  { id: "03", title: "Gujarat Samachar", role: "Key Achievement", duration: "40k–100k MAU", desc: "Achieved over 200,000+ app downloads. Delivered highly scalable news architecture optimized for heavy traffic.", tags: ["Performance", "Scale", "App Store"] },
  { id: "04", title: "TOPS Info Solutions", role: "Senior iOS Engineer", duration: "Aug 2022 – Dec 2023", desc: "Expanded across iOS, watchOS, and tvOS. Setup exhaustive UI tests, solved severe rendering spikes using Xcode Instruments.", tags: ["SwiftUI", "tvOS", "watchOS"] },
  { id: "05", title: "Sigma Solve Inc & Others", role: "iOS Developer", duration: "Mar 2016 – Dec 2022", desc: "Crafted deep B2B integrations globally. Handled deep CoreData setups and strict 1-to-1 client integrations over multiple years.", tags: ["CoreData", "Enterprise", "B2B"] },
  { id: "06", title: "EEC Flashcard", role: "Key Achievement", duration: "20k+ Downloads", desc: "Designed an interactive, deeply engaging iPad learning game driving continuous App Store adoption.", tags: ["iPadOS", "Gaming", "UIKit"] },
];

export default function Projects() {
  return (
    <section className="relative z-20 bg-[#121212] py-20 pb-32 px-6 md:px-12 text-white">
      <div className="max-w-6xl mx-auto">
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h3 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">Professional Experience</h3>
          <p className="text-lg text-white/60 font-light max-w-xl">
            A chronological highlight of my engineering roles, scalable apps shipped, and key App Store achievements.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
              className="group relative flex flex-col p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/30 transition-all duration-500 overflow-hidden cursor-default shadow-lg hover:shadow-[0_0_40px_rgba(255,255,255,0.08)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              
              <div className="mb-6 flex justify-between items-start">
                <span className="text-white/30 font-mono text-xl">{exp.duration}</span>
                <span className="text-white/20 font-bold text-5xl">{exp.id}</span>
              </div>

              <h4 className="text-3xl font-semibold mb-1 tracking-tight text-white drop-shadow-sm">{exp.title}</h4>
              <h5 className="text-lg font-medium text-blue-400 mb-4">{exp.role}</h5>
              
              <p className="text-white/70 font-light mb-16 leading-relaxed">
                {exp.desc}
              </p>
              
              <div className="absolute bottom-8 left-8 right-8 flex flex-wrap gap-2 mt-auto">
                {exp.tags.map(tag => (
                  <span key={tag} className="text-xs px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/5 text-white/90 transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
