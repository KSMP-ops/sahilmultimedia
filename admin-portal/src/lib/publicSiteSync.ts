export function getPublicSiteUrl(): string {
  const raw =
    process.env.PUBLIC_SITE_URL?.trim() ||
    process.env.NEXT_PUBLIC_PUBLIC_SITE_URL?.trim() ||
    "https://www.sahilmultimedia.com";
  return raw.replace(/\/+$/, "");
}

export async function triggerPublicSiteRevalidate(paths: string[]): Promise<void> {
  const secret = process.env.REVALIDATE_SECRET?.trim();
  const baseUrl = getPublicSiteUrl();
  if (!secret || !baseUrl) return;

  try {
    await fetch(`${baseUrl}/api/revalidate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-revalidate-secret": secret,
      },
      body: JSON.stringify({ paths }),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
  } catch (error) {
    console.warn("Public site revalidation request failed:", error);
  }
}
