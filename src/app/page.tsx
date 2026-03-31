import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <main className="w-full bg-[#121212] min-h-screen">
      <ScrollyCanvas />
      <Skills />
      <Projects />
      
      {/* Footer */}
      <footer className="relative z-20 bg-black/50 border-t border-white/10 py-12 px-6 md:px-12 text-center text-white/60">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-6">Let&apos;s build something scalable.</h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-sm font-medium">
            <a href="mailto:pratik.joshi74@gmail.com" className="hover:text-blue-400 transition-colors">pratik.joshi74@gmail.com</a>
            <span className="hidden md:inline">•</span>
            <a href="tel:+919033903693" className="hover:text-blue-400 transition-colors">+91-9033903693</a>
            <span className="hidden md:inline">•</span>
            <a href="https://www.linkedin.com/in/pratik-joshi-ios" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">linkedin.com/in/pratik-joshi-ios</a>
          </div>
          <p className="mt-8 text-xs text-white/30">
            © {new Date().getFullYear()} Pratik Joshi. Based in Ahmedabad, Gujarat, India.
          </p>
        </div>
      </footer>
    </main>
  );
}
