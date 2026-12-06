import { renderOg, ogSize } from "@/lib/og";

export const alt = "Selected work by SyncJS";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ label: "work", title: "Selected work." });
}
