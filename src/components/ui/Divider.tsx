export function Divider({ label }: { label?: string }) {
  if (!label) return <hr className="border-border" />

  return (
    <div className="flex items-center gap-4 text-small text-muted">
      <span className="h-px flex-1 bg-border" />
      {label}
      <span className="h-px flex-1 bg-border" />
    </div>
  )
}
