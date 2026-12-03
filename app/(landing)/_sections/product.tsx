import { ArrowUpRight } from "lucide-react"
import { Section, Container, Eyebrow, IconTile } from "@/components/section"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { Icon } from "@/components/icon"
import { NodeField } from "@/components/node-field"
import { products } from "@/content/products"

/** Our own product, alongside the client work. */
export function Product() {
  const product = products[0]
  if (!product) return null

  return (
    <Section tone="ink" space="lg" className="relative isolate overflow-hidden">
      <NodeField className="-right-40 -top-40 hidden size-[36rem] lg:block" />
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <Eyebrow>Our products</Eyebrow>
            <h2 className="display mt-4 text-3xl sm:text-4xl lg:text-[2.25rem]">
              {product.name}
            </h2>
            <p className="mt-2 text-lg font-medium text-brand-text">
              {product.kind}
            </p>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              {product.summary}
            </p>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Alongside client work, we build our own products for everyday
              challenges faced by individuals, businesses and organisations in
              Somalia.
            </p>
            <Button asChild size="lg" className="mt-8">
              <a href={product.url} target="_blank" rel="noopener noreferrer">
                Visit {product.urlLabel}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6">
            <div className="card p-6 sm:p-8">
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
                    <span className="font-semibold text-foreground">{f.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
