import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Section, Container, Eyebrow, IconTile } from "@/components/section"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { Icon } from "@/components/icon"
import { NodeField } from "@/components/node-field"
import { products } from "@/content/products"

/** Our own products, alongside the client work. */
export function Product() {
  if (!products.length) return null

  return (
    <Section tone="ink" space="lg" className="relative isolate overflow-hidden">
      <NodeField className="-right-40 -top-40 hidden size-[36rem] lg:block" />
      <Container>
        <Reveal>
          <Eyebrow>Our products</Eyebrow>
          <h2 className="display mt-4 max-w-2xl text-3xl sm:text-4xl lg:text-[2.25rem]">
            Software we build and run ourselves.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Alongside client work, we build our own products for everyday
            challenges faced by individuals, businesses and organisations in
            Somalia.
          </p>
        </Reveal>

        <ul className="mt-12 space-y-10 lg:space-y-14">
          {products.map((product, index) => (
            <Reveal as="li" key={product.name} delay={index * 80}>
              <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-4">
                    <span className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-surface-sunken ring-1 ring-border">
                      <Image
                        src={product.logo}
                        alt=""
                        width={56}
                        height={56}
                        className="size-10 object-contain"
                      />
                    </span>
                    <div>
                      <h3 className="display text-2xl sm:text-3xl">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-[0.9375rem] font-medium text-brand-text">
                        {product.kind}
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 max-w-md text-muted-foreground">
                    {product.summary}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    {product.url ? (
                      <Button asChild>
                        <a
                          href={product.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Visit {product.urlLabel ?? product.name}
                          <ArrowUpRight aria-hidden="true" />
                        </a>
                      </Button>
                    ) : null}
                    {product.workSlug ? (
                      <Button asChild variant={product.url ? "outline" : "default"}>
                        <Link href={`/work/${product.workSlug}`}>
                          View in portfolio
                          <ArrowRight aria-hidden="true" />
                        </Link>
                      </Button>
                    ) : null}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="card p-5 sm:p-7">
                    <p className="eyebrow text-muted-foreground">What it covers</p>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {product.features.map((f, i) => (
                        <li
                          key={f.name}
                          className={
                            "flex items-center gap-4 rounded-lg border border-border bg-background p-4 " +
                            (i === product.features.length - 1 &&
                            product.features.length % 2 === 1
                              ? "sm:col-span-2"
                              : "")
                          }
                        >
                          <IconTile>
                            <Icon name={f.icon} />
                          </IconTile>
                          <span className="font-semibold text-foreground">
                            {f.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
