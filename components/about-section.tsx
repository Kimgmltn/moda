import Image from "next/image"

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative aspect-[4/5]">
            <Image
              src="/images/atelier.jpg"
              alt="MODA 아틀리에"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-8">
            <div>
              <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
                회사 소개
              </p>
              <h2 className="font-serif text-3xl lg:text-5xl font-medium leading-tight">
                패션의 본질을
                <br />
                재정의하다
              </h2>
            </div>

            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                MODA는 2010년 서울에서 시작된 프리미엄 패션 브랜드입니다. 
                우리는 단순한 옷을 만드는 것이 아니라, 시대를 초월한 아름다움과 
                지속 가능한 가치를 담은 작품을 창조합니다.
              </p>
              <p>
                최고급 천연 소재와 숙련된 장인의 손길이 만나 탄생하는 
                MODA의 의류는 당신의 일상에 특별한 가치를 더합니다.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div>
                <p className="font-serif text-3xl lg:text-4xl font-medium">15+</p>
                <p className="text-sm text-muted-foreground mt-1">Years</p>
              </div>
              <div>
                <p className="font-serif text-3xl lg:text-4xl font-medium">50K+</p>
                <p className="text-sm text-muted-foreground mt-1">Customers</p>
              </div>
              <div>
                <p className="font-serif text-3xl lg:text-4xl font-medium">30+</p>
                <p className="text-sm text-muted-foreground mt-1">Stores</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
