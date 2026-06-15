import { Reveal } from './Reveal'

interface Props {
  eyebrow: string
  title: string
  lead?: string
}

export function SectionHeading({ eyebrow, title, lead }: Props) {
  return (
    <Reveal className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">{title}</h2>
      {lead && <p className="mt-5 text-lg leading-relaxed text-slatehaze-300">{lead}</p>}
    </Reveal>
  )
}
