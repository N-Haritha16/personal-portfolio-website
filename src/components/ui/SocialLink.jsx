// src/components/ui/SocialLink.jsx
export default function SocialLink({ type, href, label }) {
  return (
    <a className="btn-secondary" href={href} target="_blank" rel="noreferrer">
      <span>{label}</span>
    </a>
  )
}