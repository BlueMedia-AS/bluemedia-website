import SectionRow from '../components/SectionRow'
import { products } from '../content/no'

/** Våre egne produkter. Vanlige <a> uten rel, så lenkene følges. */
export default function Products() {
  return (
    <SectionRow id="produkter" title={products.title}>
      <p className="max-w-[36rem] pb-10 text-lg leading-relaxed text-mist md:text-xl">{products.intro}</p>
      <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {products.items.map((p) => (
          <li key={p.domain} className="border-t border-rule pt-5">
            <p className="text-sm uppercase tracking-wide text-mist">{p.country}</p>
            <h3 className="pt-1 text-xl font-semibold">
              <a href={p.url} className="text-ink underline decoration-blue decoration-2 underline-offset-4 hover:text-blue">
                {p.name}
              </a>{' '}
              <span className="font-normal text-mist">({p.domain})</span>
            </h3>
            <p className="pt-2 leading-relaxed text-mist">{p.description}</p>
            <ul className="pt-3">
              {p.links.map((l) => (
                <li key={l.url} className="py-1">
                  <a href={l.url} className="text-ink underline decoration-rule underline-offset-4 hover:text-blue hover:decoration-blue">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </SectionRow>
  )
}
