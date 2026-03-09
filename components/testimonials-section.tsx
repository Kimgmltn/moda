"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    quote:
      "MODA의 코트는 5년째 입고 있는데, 처음 그 느낌 그대로예요. 진정한 장인 정신을 느낄 수 있습니다.",
    author: "김수현",
    role: "패션 에디터",
  },
  {
    quote:
      "지속 가능한 패션을 추구하면서도 이렇게 세련될 수 있다는 걸 MODA가 보여줬어요.",
    author: "이지연",
    role: "스타일리스트",
  },
  {
    quote:
      "품질, 디자인, 그리고 브랜드 철학까지. MODA는 제가 찾던 모든 것을 갖추고 있어요.",
    author: "박민준",
    role: "크리에이티브 디렉터",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
  }

  return (
    <section className="py-24 lg:py-32 bg-card">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
            Recognition
          </p>
        </div>

        <div className="relative">
          <Quote className="h-12 w-12 text-border mx-auto mb-8" />

          <blockquote className="text-center">
            <p className="font-serif text-2xl lg:text-3xl font-medium leading-relaxed mb-8 text-balance">
              {`"${testimonials[currentIndex].quote}"`}
            </p>
            <footer>
              <p className="font-medium">{testimonials[currentIndex].author}</p>
              <p className="text-sm text-muted-foreground">
                {testimonials[currentIndex].role}
              </p>
            </footer>
          </blockquote>

          <div className="flex items-center justify-center gap-4 mt-12">
            <Button
              variant="outline"
              size="icon"
              onClick={goToPrevious}
              className="rounded-full"
            >
              <ChevronLeft className="h-5 w-5" />
              <span className="sr-only">이전</span>
            </Button>
            <span className="text-sm text-muted-foreground">
              {currentIndex + 1} / {testimonials.length}
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={goToNext}
              className="rounded-full"
            >
              <ChevronRight className="h-5 w-5" />
              <span className="sr-only">다음</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
