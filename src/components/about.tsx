export default function About() {
    return (
        <section id='about' className="py-20 bg-background">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-5xl font-viking font-bold mbb-6 text-primary">
                            A SAGA COMEÇOU
                        </h2>
                        <p className="text-lg font-body text-muted-foreground mb-6 leading-relaxed">
                            Em uma terra distante, onde os ventos gelados do norte encontram o calor das chamas eternas, nasceu a
                            lenda dos Ragnarok Burgers. Nossos mestres culinários, inspirados pelos grandes banquetes de Valhalla,
                            criaram receitas que despertam o guerreiro que existe em cada um.
                        </p>
                        <p className="text-lg font-body text-muted-foreground mb-6 leading-relaxed">
                            Cada hambúrguer é forjado com ingredientes selecionados pelos próprios deuses, temperados com especiarias
                            dos nove reinos e grelhados no fogo sagrado de Muspelheim.
                        </p>
                        <div className="flex items-center space-x-8">
                            <div className="text-center">
                                <div className="text-3xl font-bold font-viking text-accent">500+</div>
                                <div className="text-sm font-bold text-muted-foreground">Guerreiros Alimentados</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-viking font-bold text-accent">50+</div>
                                <div className="text-sm font-body text-muted-foreground">Receitas Epicas</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-viking font-bold text-accent">3</div>
                                <div className="text-sm font-body text-muted-foreground">Anos de Reinado</div>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/viking-restaurant-interior-with-wooden-tables-and--zKusFWXR07XYXynCZ8VOSKfAa0sA6u.jpg" alt="fundo" className="rounded-lg shadow-2xl" />
                        <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-lg">
                          <div className="text-2xl font-viking font-bold">⚔️</div>
                          <h1 className="text-sm font-bold">Forjado com Honra</h1>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}