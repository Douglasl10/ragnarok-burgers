import About from "@/components/about";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Menu } from "@/components/menu";



export default function Home() {
    return (
        <div>
            <Header />
            <Hero />
            <Menu />
            <About />
            <Footer />
        </div>
    )
}
