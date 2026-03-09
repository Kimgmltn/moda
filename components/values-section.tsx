import { Leaf, Heart, Sparkles, Shield } from "lucide-react"

const values = [
  {
    icon: Leaf,
    title: "지속 가능성",
    description:
      "환경을 생각하는 친환경 소재와 윤리적 생산 방식을 통해 지구와 함께하는 패션을 추구합니다.",
  },
  {
    icon: Heart,
    title: "장인 정신",
    description:
      "숙련된 장인들의 섬세한 손길로 완성되는 MODA의 의류는 오랜 시간 사랑받을 가치를 담고 있습니다.",
  },
  {
    icon: Sparkles,
    title: "시대를 초월한 디자인",
    description:
      "유행을 따르기보다 시간이 지나도 변하지 않는 클래식한 아름다움을 추구합니다.",
  },
  {
    icon: Shield,
    title: "품질 보증",
    description:
      "최고급 원단과 엄격한 품질 관리로 오래도록 함께할 수 있는 의류를 제공합니다.",
  },
]

export function ValuesSection() {
  return (
    <section id="values" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
            Our Philosophy
          </p>
          <h2 className="font-serif text-3xl lg:text-5xl font-medium max-w-2xl mx-auto">
            우리가 믿는 가치
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {values.map((value, index) => (
            <div
              key={index}
              className="group p-8 border border-border hover:border-accent transition-colors"
            >
              <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center mb-6 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all">
                <value.icon className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-xl font-medium mb-3">{value.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
