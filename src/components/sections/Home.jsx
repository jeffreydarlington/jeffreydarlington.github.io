import { RevealOnScroll } from "../RevealOnScroll"

export const Home = () =>{
    return(
        <section id = "home" className="min-h-screen flex items-center justify-center relative"
        >
            <RevealOnScroll>
            <div className="text-center z-10 px-4">
                <h1 className="text-5xl md:text-7xl font-bold mb6 bg-gradient-to-r from-purple-500 to-green-300 bg-clip-text text-transparent leading-right"
                >Hi, I'm Tamaramieka Jeffrey Darlington
                </h1>

                <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
                Software Developer with a data focus, building practical projects with Java, Python, SQL, React, Docker, and Linux. 
                I turn raw data into clear insights with Excel and Pandas, and I'm building cybersecurity fundamentals in networking and Linux security.                
                </p>
                <div className="flex justify-center space-x-4">
                    <a href="#projects" 
                    className="bg-purple-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.4)]"
                    >
                        View Projects
                    </a>

                    <a href="#contact" 
                    className="border border-purple-500/50 text-purple-500 py-3 px-6 rounded font-medium transition-all duration-200
                     hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.2)] hover:bg-purple-500/10"
                     >
                        Contact Me
                    </a>
                </div>
            </div>
            </RevealOnScroll>
        </section>
    )
}