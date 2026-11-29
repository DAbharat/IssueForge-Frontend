export function formatArchiveDate(dateStr?: string): string {
  if (!dateStr) return "N/A"
  try {
    const date = new Date(dateStr)
    if (Number.isNaN(date.getTime())) return "N/A"
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(date)
  } catch {
    return "N/A"
  }
}

export function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return "N/A"
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
