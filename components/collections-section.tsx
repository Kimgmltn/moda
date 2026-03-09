import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const collections = [
  {
    id: 1,
    name: "Autumn Essentials",
    description: "가을의 따스함을 담은 코트 컬렉션",
    image: "/images/collection-1.jpg",
    itemCount: "24 Products",
  },
  {
    id: 2,
    name: "Cozy Knits",
    description: "부드러운 니트웨어 시리즈",
    image: "/images/collection-2.jpg",
    itemCount: "18 Products",
  },
  {
    id: 3,
    name: "Summer Linen",
    description: "청량한 여름 린넨 컬렉션",
    image: "/images/collection-3.jpg",
    itemCount: "32 Products",
  },
]

export function CollectionsSection() {
  return (
    <section id="collections" className="py-24 lg:py-32 bg-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
            Our Collections
          </p>
          <h2 className="font-serif text-3xl lg:text-5xl font-medium">
            계절의 아름다움을 담다
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href="#"
              className="group block"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-6">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors" />
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
              </div>
              <p className="text-xs tracking-wider text-muted-foreground mb-2">
                {collection.itemCount}
              </p>
              <h3 className="font-serif text-xl font-medium mb-1">
                {collection.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {collection.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
