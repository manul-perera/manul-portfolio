import { ArrowDown } from "lucide-react"

export const MainSection = () => {
    return <section id="main"
        className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
        <div className="container max-w-4xl mx-auto text-center z-10">
            <div className="space-y-6">
                <h1 className="tex-4xl md:text-6xl font-bold">
                    <span className="text-secondary opacity-0 animate-fade-in">Hi ,I'm </span>
                    <span className="text-primary opacity-0 animate-fade-in-delay-1"> Manul</span>
                    <span className="text-secondary opacity-0 animate-fade-in-delay-2"> Perera</span>
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground text-secondary max-2-2xl mx-auto opacity-0 animate-fade-in-delay-3">
                    I’m a graphic designer, digital marketer, and web developer with 1+ year of experience crafting
                    branding and social media campaigns that stand out. I build bright, modern visuals and engage
                    audiences with strategy.
                </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">

                <a href="social-media-posts" className="px-6 py-2 rounded-full bg-primary text-primary-foreground 
            font-medium transition-all duration-300 hover:shaow-[0_0_10px_rgba(139,93,246,0.5)] hover:scale-10s active:scale-95">View My Portfolio</a>

            <a href="" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">Download CV</a>
            </div>

        </div>
        <div className="absolute text-secondary bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span>Scroll</span>
        <ArrowDown  className="h-6 w-6 text-primary"/>
        </div>
    </section>
}