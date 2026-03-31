"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Core & Reactive",
    skills: ["Swift", "Objective-C", "SwiftUI", "UIKit", "RxSwift", "Combine", "Swift Concurrency"]
  },
  {
    title: "Architecture & Data",
    skills: ["MVVM", "Clean Architecture", "Coordinator", "CoreData", "Firebase", "Keychain", "SQLite"]
  },
  {
    title: "Networking & Tools",
    skills: ["REST APIs", "WebSockets", "Alamofire", "XCTest", "Jenkins", "CI/CD", "Instruments"]
  }
];

export default function Skills() {
  return (
    <section className="relative z-20 bg-[#121212] py-20 px-6 md:px-12 text-white border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-4xl md:text-5xl font-bold tracking-tighter mb-12">Technical Arsenal</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skillCategories.map((cat, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm shadow-xl hover:border-white/20 transition-colors duration-500">
                <h4 className="text-xl font-semibold text-blue-400 mb-6">{cat.title}</h4>
                <div className="flex flex-wrap gap-3">
                  {cat.skills.map(skill => (
                    <span key={skill} className="px-4 py-2 bg-white/10 rounded-lg text-sm font-medium text-white/90">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
