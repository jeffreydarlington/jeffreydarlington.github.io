import { RevealOnScroll } from "../RevealOnScroll"

export const Skills = () => {
  return (
    <section id="Skills" className="min-h-screen flex items-center justify-center py-20">
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-purple-500 to-yellow-300  bg-clip-text text-transparent text-center">
            Skills
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">


            {/* Networking */}
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-yellow-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
              <h3 className="text-xl font-bold mb-2">Networking</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "OSI & TCP/IP Models",
                  "IPv4 Addressing",
                  "Subnetting",
                  "DNS & DHCP",
                  "Ethernet & Switching",
                  "Packet Tracer",
                  "Cisco IOS Basics",
                ].map((skill, key) => (
                  <span
                    key={key}
                    className="bg-yellow-500/10 text-purple-500 py-1 px-3 rounded-full text-sm hover:bg-yellow-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Cybersecurity */}
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-yellow-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
              <h3 className="text-xl font-bold mb-2">Cybersecurity</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Threat & Attack Types",
                  "Network Defense Fundamentals",
                  "Endpoint Security",
                  "CCST Cybersecurity (in progress)",
                ].map((skill, key) => (
                  <span
                    key={key}
                    className="bg-yellow-500/10 text-purple-500 py-1 px-3 rounded-full text-sm hover:bg-yellow-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>


            {/* Data & Analytics */}
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-yellow-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
              <h3 className="text-xl font-bold mb-2">Data</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Python (Pandas, NumPy)",
                  "SQL",
                  "PostgreSQL",
                  "Excel",
                  "IBM Cognos Analytics",
                  "APIs",
                  "Data Cleaning",
                  "Visualization"
                ].map((skill, key) => (
                  <span
                    key={key}
                    className="bg-yellow-500/10 text-purple-500 py-1 px-3 rounded-full text-sm hover:bg-yellow-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                  >
                    {skill}
                  </span> 
                ))}
              </div>
            </div>

            {/* Frontend */}
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-yellow-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
              <h3 className="text-xl font-bold mb-2">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "React",
                  "TailwindCSS",
                  "Redux",
                ].map((skill, key) => (
                  <span
                    key={key}
                    className="bg-yellow-500/10 text-purple-500 py-1 px-3 rounded-full text-sm hover:bg-yellow-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Backend */}
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-yellow-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
              <h3 className="text-xl font-bold mb-2">Backend</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Java",
                  "Node.js",
                  "Docker",
                  "Maven",
                ].map((skill, key) => (
                  <span
                    key={key}
                    className="bg-yellow-500/10 text-purple-500 py-1 px-3 rounded-full text-sm hover:bg-yellow-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Other / Programming Foundations */}
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-yellow-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
              <h3 className="text-xl font-bold mb-2">Programming Foundations</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "C/C++",
                  "OOP",
                  "Version Control (Git/GitHub)",
                  "Gitflow",
                  "Linux/CLI",
                  "Bash Scripting",
                  "Regex",
                  "Problem Solving",
                ].map((skill, key) => (
                  <span
                    key={key}
                    className="bg-yellow-500/10 text-purple-500 py-1 px-3 rounded-full text-sm hover:bg-yellow-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </RevealOnScroll>
    </section>
  )
}