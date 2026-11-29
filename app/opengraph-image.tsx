import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "assets/profile.jpg"), "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 80px",
          background: "linear-gradient(120deg, #050814 45%, #151a45 75%, #2a1650)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700 }}>{profile.name}</div>
          <div style={{ fontSize: 40, color: "#8fb8ff", marginTop: 12 }}>{profile.title}</div>
          <div style={{ fontSize: 28, color: "#a3aecb", marginTop: 28 }}>React · Next.js · TypeScript · Node.js</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/jpeg;base64,${photo}`}
          width={400}
          height={400}
          alt=""
          style={{ borderRadius: 48, border: "3px solid #8b6cff" }}
        />
      </div>
    ),
    size,
  );
}
