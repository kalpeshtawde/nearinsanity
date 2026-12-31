/**
 * The signed-in account's library: what has been bought, and the files.
 *
 * Downloads need the auth token, and an <a href> cannot send a header, so the
 * file is fetched and handed to the browser as a blob instead.
 */
const API_BASE = (import.meta.env.VITE_API_BASE as string | undefined) ?? '';

export interface LibraryItem {
  id: string;
  title: string;
  tag: string;
  image_url: string | null;
  download_url: string;
  purchased_at: string;
}

export interface Library {
  count: number;
  items: LibraryItem[];
}

export async function fetchLibrary(token: string | null): Promise<Library> {
  const res = await fetch(`${API_BASE}/api/v1/library/`, {
    credentials: 'omit',
    headers: {
      Accept: 'application/json',
      ...(token ? { Authorization: `Token ${token}` } : {}),
    },
  });
  if (!res.ok) throw new Error(`Library request failed (${res.status})`);
  return (await res.json()) as Library;
}

/** The download endpoint for one owned cartoon. */
export function libraryDownloadUrl(imageId: string): string {
  return `${API_BASE}/api/v1/library/${imageId}/download/`;
}

/** The "download everything" zip. */
export function libraryDownloadAllUrl(): string {
  return `${API_BASE}/api/v1/library/download/`;
}

/** Download an entitled file with the auth header, then save it. */
export async function downloadFile(
  url: string,
  token: string | null,
  fallbackName: string,
): Promise<void> {
  const res = await fetch(url, {
    credentials: 'omit',
    headers: {
      Accept: '*/*',
      ...(token ? { Authorization: `Token ${token}` } : {}),
    },
  });
  if (!res.ok) {
    const data: unknown = await res.json().catch(() => ({}));
    const detail =
      data && typeof data === 'object' && 'detail' in data
        ? String((data as { detail: unknown }).detail)
        : `Download failed (${res.status})`;
    throw new Error(detail);
  }

  const blob = await res.blob();
  // The API exposes Content-Disposition (see CORS_EXPOSE_HEADERS), so the
  // server's filename wins; the caller's is only a fallback.
  const disposition = res.headers.get('Content-Disposition') ?? '';
  const named = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(disposition);
  const link = document.createElement('a');
  const objectUrl = URL.createObjectURL(blob);
  link.href = objectUrl;
  link.download = named ? decodeURIComponent(named[1]) : fallbackName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(objectUrl);
}
