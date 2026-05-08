export default function Button({ children, href, variant = 'primary', ...props }) {
  const className = variant === 'primary' ? 'btn-primary' : 'btn-secondary'
  if (href) {
    return (
      <a className={className} href={href} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button className={className} {...props}>
      {children}
    </button>
  )
}