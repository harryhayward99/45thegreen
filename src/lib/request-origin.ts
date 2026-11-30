import { site } from "@/content/site";

function forwardedHost(headerList: Headers) {
  const raw = headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "";
  return raw.split(",")[0]?.trim() ?? "";
}

/** The address this request was actually served from. */
export function requestOrigin(headerList: Headers) {
  const host = forwardedHost(headerList);
  if (!host) return site.url;
  const proto =
    headerList.get("x-forwarded-proto")?.split(",")[0]?.trim() ??
    (host.startsWith("localhost") || host.startsWith("127.0.0.1")
      ? "http"
      : "https");
  return `${proto}://${host}`;
}

export function isPreviewHost(headerList: Headers) {
  return forwardedHost(headerList).endsWith(".vercel.app");
}
