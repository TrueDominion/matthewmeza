import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { MEMBERS, NODES } from "@/components/Brand";
import { site, writing } from "@/content";
import { formatDate, getArticles } from "@/lib/writing";

/**
 * Social cards drawn at build time with next/og, in the style of home.png:
 *   /images/og/writing/<slug>.png  one per article
 *   /images/og/writing.png         the Writing page, and the one path that
 *                                  keeps the static export valid with no articles
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ card: ["writing.png"] }, ...getArticles().map((a) => ({ card: ["writing", `${a.slug}.png`] }))];
}

const PAPER = "#f7f5f0";
const GRAPHITE = "#14161a";
const ORANGE = "#ff5a1f";
const MUTED = "#4e5560";
const LINE = "rgba(20, 22, 26, 0.05)";

const font = (file: string) => fs.readFile(path.join(process.cwd(), "assets/fonts", file));

export async function GET(_request: Request, { params }: { params: Promise<{ card: string[] }> }) {
  const file = (await params).card[1];
  const article = getArticles().find((a) => `${a.slug}.png` === file);
  const title = article?.title ?? writing.title;
  const caption = article
    ? `${formatDate(article.date)} · ${writing.levers[article.lever]}`
    : writing.eyebrow;
  const size = title.length <= 45 ? 80 : title.length <= 80 ? 64 : 50;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "72px 80px 60px",
        color: GRAPHITE,
        backgroundColor: PAPER,
        backgroundImage: `linear-gradient(${LINE} 1px, transparent 1px), linear-gradient(90deg, ${LINE} 1px, transparent 1px)`,
        backgroundSize: "30px 30px",
        fontFamily: "DM Sans",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <svg width={128} height={64} viewBox="0 0 200 100" fill="none">
          {MEMBERS.map((d) => (
            <path key={d} d={d} stroke={GRAPHITE} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          ))}
          {NODES.map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={8} fill={ORANGE} />
          ))}
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 40, letterSpacing: "-0.02em", lineHeight: 1.1 }}>{site.name}</div>
          <div
            style={{
              fontFamily: "IBM Plex Mono",
              fontSize: 16,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: MUTED,
              marginTop: 6,
            }}
          >
            {site.tagline}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flex: 1, alignItems: "center" }}>
        <div style={{ fontSize: size, letterSpacing: "-0.03em", lineHeight: 1.1, lineClamp: 4, display: "block" }}>
          {title}
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 5, height: 2, backgroundColor: GRAPHITE }} />
        {[0, 1, 2, 3, 4].map((n) => (
          <div key={n} style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: ORANGE }} />
        ))}
      </div>
      <div
        style={{
          fontFamily: "IBM Plex Mono",
          fontSize: 20,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: MUTED,
          marginTop: 24,
        }}
      >
        {caption}
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "DM Sans", data: await font("dm-sans-latin-700-normal.woff"), weight: 700 },
        { name: "IBM Plex Mono", data: await font("ibm-plex-mono-latin-400-normal.woff"), weight: 400 },
      ],
    },
  );
}
