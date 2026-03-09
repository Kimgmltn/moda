import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="text-center max-w-4xl mx-auto mb-12 lg:mb-16">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-medium leading-tight tracking-tight text-balance">
            시대를 초월한
            <br />
            우아함을 담다
          </h1>
          <p className="mt-6 lg:mt-8 text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            MODA는 지속 가능한 패션과 장인 정신을 바탕으로
            당신만의 스타일을 완성합니다.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 lg:gap-16 mb-12 lg:mb-20">
          <Link
            href="#story"
            className="group flex flex-col items-center gap-3 text-sm tracking-widest uppercase"
          >
            <span className="text-muted-foreground group-hover:text-foreground transition-colors">
              브랜드 스토리
            </span>
            <span className="w-10 h-10 rounded-full border border-accent flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-all">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>

          <div className="relative w-full max-w-xl aspect-[4/5] lg:aspect-[3/4]">
            <Image
              src="/images/hero-fashion.jpg"
              alt="MODA 패션 컬렉션"
              fill
              className="object-cover"
              priority
            />
          </div>

          <Link
            href="#collections"
            className="group flex flex-col items-center gap-3 text-sm tracking-widest uppercase"
          >
            <span className="text-muted-foreground group-hover:text-foreground transition-colors">
              컬렉션 보기
            </span>
            <span className="w-10 h-10 rounded-full border border-accent flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-all">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
