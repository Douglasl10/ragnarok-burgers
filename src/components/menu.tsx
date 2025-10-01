import { Button } from "./ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"

const burger = [
    {
        name: "Thor's Thunder",
        description: "Hamburguer duplo com bacon, queijo cheddar e molho especial dos deuses",
        price: "R$ 35,00",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/epic-burger-with-lightning-effects-HKdUimoJbBASTyEstqqbXlAWIVwqyb.jpg"
    },
    {
    name: "Odin's Wisdom",
    description: "Hambúrguer gourmet com cogumelos, queijo brie e cebola caramelizada",
    price: "R$ 28,90",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/gourmet-burger-with-mushrooms-and-cheese-oBMG2YnvdSifBKlb6r33tjZAVOVlhk.jpg",
  },
  {
    name: "Loki's Chaos",
    description: "Hambúrguer picante com pimenta jalapeño, queijo pepper jack e molho ardente",
    price: "R$ 30,90",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/spicy-burger-with-flames-and-peppers-4lo4Q4wNDtx8EJFvQZmp3T2loxIvvB.jpg",
  },
  {
    name: "Freya's Garden",
    description: "Hambúrguer vegetariano com quinoa, cogumelos portobello e molho de ervas",
    price: "R$ 26,90",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/vegetarian-burger-with-herbs-and-vegetables-l6B8p6FRNCRatqgvUYNgeyDxjerHTv.jpg",
  },
]


export function Menu() {
    return (
        <section className="py-20 bg-secondary/10" id="menu">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-viking font-bold mb-4 text-primary">ARSENAL DE SABORES</h2>
                    <p className="text-xl font-body text-muted-foreground max-w-2xl mx-auto">Escolha sua arma de batalha contra a fome</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {burger.map((burgers, index) => (
                        <Card key={index} className="bg-card border-border hover:border-primary/50 transition-all duration-300 group">
                            <CardHeader className="p-0">    
                                <div className="relative overflow-hidden rounded-t-lg">
                                    <img src={burgers.image} alt={burgers.name} className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-300" />
                                    <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full font-bold">
                                        {burgers.price}
                                    </div>
                                </div>
                            </CardHeader>

                            <CardContent className="p-6">
                                <CardTitle className="text-xl font-viking mb-2 text-foreground">{burgers.name}</CardTitle>
                                <CardDescription className="font-body text-muted-foreground mb-4">{burgers.description}</CardDescription>
                                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer">Adicionar ao Carrinho</Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}