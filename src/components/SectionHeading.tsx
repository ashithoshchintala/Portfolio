interface Props { number: string; label: string; title: string; description?: string }
export default function SectionHeading({number,label,title,description}:Props) {
  return <div className="section-heading"><div><p className="eyebrow"><span className="section-number">{number}</span>{label}</p><h2>{title}</h2></div>{description && <p className="section-description">{description}</p>}</div>;
}

