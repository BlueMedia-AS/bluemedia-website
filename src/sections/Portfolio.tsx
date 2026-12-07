import SectionRow from '../components/SectionRow'
import { portfolio } from '../content/no'

export default function Portfolio() {
  return (
    <SectionRow id="kunder" title={portfolio.clientsTitle}>
      <ul className="grid text-lg sm:grid-cols-2 sm:gap-x-8 md:text-xl">
        {portfolio.clients.map((client) => (
          <li key={client} className="border-b border-rule py-3 first:border-t sm:[&:nth-child(2)]:border-t">
            {client}
          </li>
        ))}
      </ul>
    </SectionRow>
  )
}
