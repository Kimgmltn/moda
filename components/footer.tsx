import Link from "next/link"
import { Instagram, Facebook, Youtube } from "lucide-react"

const footerLinks = {
  shop: [
    { label: "신상품", href: "#" },
    { label: "베스트셀러", href: "#" },
    { label: "아우터", href: "#" },
    { label: "니트웨어", href: "#" },
    { label: "액세서리", href: "#" },
  ],
  about: [
    { label: "브랜드 스토리", href: "#story" },
    { label: "지속 가능성", href: "#values" },
    { label: "매장 안내", href: "#" },
    { label: "채용 정보", href: "#" },
  ],
  support: [
    { label: "고객센터", href: "#" },
    { label: "배송 안내", href: "#" },
    { label: "교환 및 반품", href: "#" },
    { label: "FAQ", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-serif text-2xl font-semibold tracking-wider">
              MODA
            </Link>
            <p className="mt-4 text-sm text-primary-foreground/70 leading-relaxed">
              시대를 초월한 우아함을 담은
              <br />
              프리미엄 패션 브랜드
            </p>
            <div className="flex items-center gap-4 mt-6">
              <Link
                href="#"
                className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                aria-label="Youtube"
              >
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium tracking-wider uppercase mb-4">Shop</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium tracking-wider uppercase mb-4">About</h3>
            <ul className="space-y-3">
              {footerLinks.about.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium tracking-wider uppercase mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-primary-foreground/70">
              © 2024 MODA. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-primary-foreground/70">
              <Link href="#" className="hover:text-primary-foreground transition-colors">
                개인정보처리방침
              </Link>
              <Link href="#" className="hover:text-primary-foreground transition-colors">
                이용약관
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Large MODA text at bottom */}
      <div className="border-t border-primary-foreground/10 py-12 overflow-hidden">
        <p className="font-serif text-[15vw] lg:text-[12vw] font-semibold tracking-wider text-center text-primary-foreground/5 select-none">
          MODA
        </p>
      </div>
    </footer>
  )
}
