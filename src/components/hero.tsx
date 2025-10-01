import { Button } from "./ui/button";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-secondary/20">
            <div className="absolute inset-0 bg-[url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/viking-restaurant-interior-with-wooden-tables-and--zKusFWXR07XYXynCZ8VOSKfAa0sA6u.jpg')] bg-cover bg-center opacity-20"></div>

            <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
                <h1 className="text-6xl md:text-8xl fonnt-viking font-bold mb-6 text-balance">SABORES DOS <span className="text-primary block">VÍKING</span></h1>
                <p className="text-xl md:text-2xl font-body mb-8 text-muted-foreground max-w-2xl mx-auto text-pretty">
                    Hambúrgueres épicos forjados com o espírito dos guerreiros nórdicos. Cada mordida é uma batalha de sabores!Hambúrgueres épicos forjados com o espírito dos guerreiros nórdicos. Cada mordida é uma batalha de sabores!
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size='lg' className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-4 cursor-pointer">🍔 Ver Cardápio</Button>
                    <Button size='lg' className="border-accent text-accent hover:bg-accent hover:text-accent-foreground text-lg px-8 py-4 bg-transparent cursor-pointer" variant="outline">⚔️ Nossa História</Button>
                </div>
            </div>
        </section>
    )
}