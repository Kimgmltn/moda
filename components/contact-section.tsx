import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactSection() {
  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
              Contact Us
            </p>
            <h2 className="font-serif text-3xl lg:text-5xl font-medium mb-8">
              함께 이야기해요
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-12">
              MODA에 대해 궁금한 점이 있으시거나, 협업 제안이 있으시다면 
              언제든 연락해 주세요. 빠른 시일 내에 답변 드리겠습니다.
            </p>

            <div className="space-y-8">
              <div>
                <p className="text-sm tracking-widest uppercase text-muted-foreground mb-2">
                  Email
                </p>
                <p className="font-medium">hello@moda.kr</p>
              </div>
              <div>
                <p className="text-sm tracking-widest uppercase text-muted-foreground mb-2">
                  Phone
                </p>
                <p className="font-medium">02-1234-5678</p>
              </div>
              <div>
                <p className="text-sm tracking-widest uppercase text-muted-foreground mb-2">
                  Address
                </p>
                <p className="font-medium">서울특별시 강남구 청담동 123-45</p>
              </div>
            </div>
          </div>

          <div>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    이름
                  </label>
                  <Input
                    id="name"
                    placeholder="홍길동"
                    className="border-border bg-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    이메일
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="hello@example.com"
                    className="border-border bg-transparent"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">
                  제목
                </label>
                <Input
                  id="subject"
                  placeholder="문의 제목을 입력해주세요"
                  className="border-border bg-transparent"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  메시지
                </label>
                <Textarea
                  id="message"
                  placeholder="문의 내용을 입력해주세요"
                  rows={6}
                  className="border-border bg-transparent resize-none"
                />
              </div>
              <Button className="w-full sm:w-auto px-8">
                메시지 보내기
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
