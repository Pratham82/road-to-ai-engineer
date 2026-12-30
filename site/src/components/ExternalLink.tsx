/** A link that opens in a new tab, or plain text when there is no URL. */
export default function ExternalLink({ url, children }: { url?: string; children: string }) {
  if (!url) return <>{children}</>
  return (
    <a href={url} target="_blank" rel="noopener">
      {children}
    </a>
  )
}
