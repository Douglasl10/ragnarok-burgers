import { Button } from "./ui/button";

export function Header() {
    return (
        <header className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-sm border-b border-border">
            <div className="container mx-auto px-4 py-4 flex items-center justify-center">
                <div className="flex items-center space-x-2">
                    <div className="text-2xl">⚔️</div>
                    <h1 className="text-2xl font-viking font-bold text-primary mx-5">RAGNAROK BURGERS</h1>
                </div>

                <nav className="hidden md:flex items-center space-x-6 mx-5">
                    <a href="#menu" className="font-body hover:text-primary transition-colors">
                        Cardápio
                    </a>
                     <a href="#sobre" className="font-body hover:text-primary transition-colors">
                        Sobre
                    </a> <a href="#contato" className="font-body hover:text-primary transition-colors">
                        Contato
                    </a>
                </nav>

                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Fazer Pedido</Button>
            </div>
        </header>
    )
}