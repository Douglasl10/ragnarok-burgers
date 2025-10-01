export function Footer() {
  return (
    <footer id="contact" className="bg-secondary py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="text-2xl">⚔️</div>
              <h3 className="text-2xl font-viking font-bold text-primary">RAGNAROK BURGERS</h3>
            </div>
            <p className="font-body text-muted-foreground mb-4">Onde cada refeição é uma batalha épica de sabores.</p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground">
                📱
              </div>
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground">
                📧
              </div>
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground">
                📍
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-viking font-bold mb-4 text-accent">HORÁRIO DE BATALHA</h4>
            <div className="space-y-2 font-body text-muted-foreground">
              <div>Segunda - Quinta: 18h - 23h</div>
              <div>Sexta - Sábado: 18h - 01h</div>
              <div>Domingo: 18h - 22h</div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-viking font-bold mb-4 text-accent">LOCALIZAÇÃO</h4>
            <div className="space-y-2 font-body text-muted-foreground">
              <div>Rua dos Guerreiros, 123</div>
              <div>Valhalla, Reino Nórdico</div>
              <div>CEP: 12345-678</div>
              <div className="text-primary">(11) 9999-9999</div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="font-body text-muted-foreground">
            © 2024 Ragnarok Burgers. Todos os direitos reservados aos deuses nórdicos.
          </p>
        </div>
      </div>
    </footer>
  )
}
