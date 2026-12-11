import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Branded share image (1200×630) for every page: /og?title=...&label=...&photo=/team/x.jpg
 * Used for WhatsApp, LinkedIn, X and Facebook previews.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") || "Where Ideas Evolve into Solutions.").slice(0, 110);
  const label = (searchParams.get("label") || "TORQIEVO").slice(0, 40);
  const photo = searchParams.get("photo");

  let photoSrc: string | null = null;
  if (photo && /^\/team\/[a-z0-9-]+\.(jpg|png)$/.test(photo)) {
    try {
      const buf = await readFile(join(/* turbopackIgnore: true */ process.cwd(), "public", photo));
      photoSrc = `data:image/${photo.endsWith(".png") ? "png" : "jpeg"};base64,${buf.toString("base64")}`;
    } catch {
      photoSrc = null;
    }
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(135deg, #0B0720 0%, #25134D 60%, #6A2FC8 130%)",
          color: "#F2E9FF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 18, height: 18, borderRadius: 999, background: "#9D71E8" }} />
            <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: 6 }}>TORQIEVO</div>
            <div style={{ fontSize: 22, color: "#D1B8FF", marginLeft: 12, textTransform: "uppercase", letterSpacing: 3 }}>{label}</div>
          </div>
          <div style={{ fontSize: title.length > 60 ? 54 : 66, fontWeight: 700, lineHeight: 1.1, color: "#FFFFFF", maxWidth: photoSrc ? 640 : 1000 }}>
            {title}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#D1B8FF" }}>
            <span>Where Ideas Evolve into Solutions.</span>
            <span>torqievo.online</span>
          </div>
        </div>
        {photoSrc && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photoSrc} alt="" width={420} height={630} style={{ width: 420, height: 630, objectFit: "cover", objectPosition: "top" }} />
        )}
      </div>
    ),
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000, immutable" } },
  );
}
