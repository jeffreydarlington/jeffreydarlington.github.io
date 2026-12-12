import { RevealOnScroll } from "../RevealOnScroll"

export const Projects = () =>{
    return (
    <section id="projects" className="min-h-screen flex item-center justify-center py-20">
        <RevealOnScroll>
        

        <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-purple-500 to-green-400 bg-clip-text text-transparent text-center"> 
                Featured Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-green-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                <h3 className="text-xl font-bold mb-2">Cisco Labs - CCST</h3>
                <p className="text-gray-400 mb-4">
                 A collection of hands-on Cisco networking labs covering foundational networking concepts and practical configuration exercises for CCST preparation.
                </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                         {["Cisco", "Networking", "CCST"].map((tech, key) => (
                             <span
                                 key={key}
                                    className="bg-green-500/10 text-purple-500 py-1 px-3 rounded-full text-sm hover:bg-green-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                             >
                            {tech}
                        </span>
                                ))}
                        </div>

                        <div className="flex justify-between items-center">
                             <a
                             href="https://github.com/jeffreydarlington/Cisco-Labs-CCST"
                            className="text-purple-400 hover:text-green-300 transition-colors my-4"
                           >
                            View Project →
                            </a>
                            </div>
                        </div>

            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-green-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">

                    <h3 className="text-xl font-bold mb-2">Revenue-Data-and-Building-a-Dashboard-v1</h3>
                    <p className="text-gray-400 mb-4">
                    This project involves web scraping revenue data from a specified website using Python and BeautifulSoup. The scraped data is then processed and visualized in a dashboard format using Jupyter Notebook, providing insights into revenue trends and patterns.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {["Python","Jupyter Notebook","WebScraping", "BeautifulSoup"].map((tech, key)=>(
                            <span 
                            key={key}
                                className="bg-green-500/10 text-purple-500 py-1 px-3 rounded-full text-sm hover:bg-green-500/20
                                                hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                            "
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    <div className="flex justify-between items-center">
                        <a href="https://github.com/jeffreydarlington/Revenue-Data-and-Building-a-Dashboard-v1/tree/main" 
                        className="text-purple-400 hover:text-yellow-300 transition-colors my-4"
                        >View Project → {""}</a>
                     </div>
                    </div>

                <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-yellow-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                    <h3 className="text-xl font-bold mb-2">CPU_Simulator</h3>
                    <p className="text-gray-400 mb-4">
                    A virtual CPU simulator written in C++ that can execute simple assembly-like programs. This educational tool demonstrates fundamental CPU concepts including instruction execution, register management, memory operations, and program flow control.                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {["C++"].map((tech, key)=>(
                            <span 
                            key={key}
                                className="bg-yellow-500/10 text-purple-500 py-1 px-3 rounded-full text-sm hover:bg-yellow-500/20
                                                hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                            "
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    <div className="flex justify-between items-center">
                        <a href="https://github.com/jeffreydarlington/CPU_Simulator" 
                        className="text-purple-400 hover:text-yellow-300 transition-colors my-4"
                        >View Project → {""}</a>
                    </div>
                </div>
            </div>
        </div>
        </RevealOnScroll>
    </section>)
}
