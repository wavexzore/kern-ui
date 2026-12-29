export type AvatarProps = { name: string; src?: string; size?: 'sm' | 'md' | 'lg'; tone?: 'neutral' | 'accent' }
const initials = (name: string) => name.trim().slice(0, 2).toUpperCase()
export function Avatar({ name, src, size = 'md', tone = 'neutral' }: AvatarProps) {
  return (
    <span className="kern-avatar" data-size={size} data-tone={tone} role="img" aria-label={name}>
      {src ? <img className="kern-avatar__img" src={src} alt="" /> : <span className="kern-avatar__initials" aria-hidden="true">{initials(name)}</span>}
    </span>
  )
}
