import { bySlug } from '@wavexzore/kern-ui/registry'
import { useKern } from '@wavexzore/kern-ui'

export function ApiTable({ slug }: { slug: string }) {
  const entry = bySlug(slug)
  const { locale, labels } = useKern()
  const zh = locale.startsWith('zh')
  if (!entry) return <p>Unknown component: {slug}</p>
  return (
    <table className="kern-api">
      <caption className="kern-sr-only">{labels.srApi ?? 'API'}</caption>
      <thead><tr><th>Prop</th><th>Type</th><th>{zh ? '说明' : 'Description'}</th></tr></thead>
      <tbody>{entry.api.props.map((p) => <tr key={p.name}><td><code>{p.name}</code></td><td><code>{p.type}</code></td><td>{zh ? p.description.zh : p.description.en}</td></tr>)}</tbody>
    </table>
  )
}
