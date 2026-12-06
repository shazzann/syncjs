import { renderOg, ogSize } from "@/lib/og";

export const alt = "About SyncJS";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ label: "about", title: "A small studio that keeps client, team and code in step." });
}
