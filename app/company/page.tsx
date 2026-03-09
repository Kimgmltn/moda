"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function CompanyPage() {
  const [years, setYears] = useState<string>("")
  const [message, setMessage] = useState<string>("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const parsed = Number(years)

    if (!years || Number.isNaN(parsed) || parsed <= 0) {
      setMessage("회사 연식을 숫자로 정확히 입력해주세요.")
      return
    }

    if (parsed >= 20) {
      setMessage(`${parsed}년의 역사를 가진 클래식 하우스로, 축적된 노하우와 장인 정신을 바탕으로 시대를 초월한 스타일을 제안합니다.`)
    } else if (parsed >= 5) {
      setMessage(`${parsed}년 동안 성장해 온 모던 럭셔리 브랜드로, 전통과 트렌드를 균형 있게 담아내고 있습니다.`)
    } else {
      setMessage(`설립 ${parsed}년차의 감각적인 뉴 브랜드로, 실험적인 디자인과 자유로운 감성을 통해 새로운 패션 경험을 선사합니다.`)
    }
  }

  return (
    <main className="min-h-screen pt-24 pb-16 px-6">
      <div className="mx-auto max-w-3xl space-y-10">
        <div className="space-y-3">
          <h1 className="font-serif text-3xl md:text-4xl font-semibold tracking-wide">
            회사소개
          </h1>
          <p className="text-muted-foreground">
            MODA 브랜드의 분위기를 참고하여, 운영하고 있는 회사의 연식을 입력하면
            그에 맞는 간단한 소개 문구를 안내해 드립니다.
          </p>
        </div>

        <section className="rounded-2xl border border-border bg-background/60 p-6 md:p-8 space-y-6">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <label className="block space-y-2">
              <span className="text-sm font-medium text-muted-foreground">
                회사 연식 (년 수)
              </span>
              <input
                type="number"
                min={1}
                value={years}
                onChange={(e) => setYears(e.target.value)}
                placeholder="예: 3, 7, 25 ..."
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </label>

            <Button type="submit" className="w-full md:w-auto">
              회사소개 안내 보기
            </Button>
          </form>

          {message && (
            <div className="mt-4 rounded-lg border border-dashed border-border bg-muted/40 p-4 text-sm leading-relaxed">
              {message}
            </div>
          )}
        </section>

        <div className="text-sm text-muted-foreground">
          <Link
            href="/"
            className="underline underline-offset-4 hover:text-foreground"
          >
            메인 페이지로 돌아가기
          </Link>
        </div>
      </div>
    </main>
  )
}

