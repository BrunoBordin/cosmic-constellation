import { Rocket, Users, Lock, Sparkles } from "lucide-react"

const features = [
  {
    icon: Rocket,
    title: "Crescimento Orgânico",
    description:
      "Cada novo holder adiciona uma estrela ao nosso céu, criando uma constelação viva que representa nossa comunidade em expansão.",
  },
  {
    icon: Users,
    title: "Comunidade Conectada",
    description:
      "Linhas invisíveis conectam cada estrela, simbolizando os laços que unem nossa comunidade através da blockchain.",
  },
  {
    icon: Lock,
    title: "Segurança Cósmica",
    description:
      "Protegido pela tecnologia blockchain mais avançada, seu investimento está seguro como as estrelas no universo.",
  },
  {
    icon: Sparkles,
    title: "Transparência Total",
    description: "Cada transação é visível e verificável, como estrelas brilhando no céu noturno para todos verem.",
  },
]

export function AboutSection() {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Um Universo de{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              Possibilidades
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Mais do que um token, somos uma constelação de sonhadores construindo o futuro
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-card/30 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>

                <h3 className="text-2xl font-bold text-foreground mb-3">{feature.title}</h3>

                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
