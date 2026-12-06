import { renderOg, ogSize } from "@/lib/og";

export const alt = "Start a project with SyncJS";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ label: "contact", title: "Start a project." });
}
