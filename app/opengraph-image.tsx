import { ImageResponse } from "next/og";
import { brand } from "@/lib/brand";
import { yorksteadDarkLogoDataUri } from "@/lib/brand-logo-data";

export const alt = `${brand.name} — ${brand.descriptor}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", overflow: "hidden", background: "#11161D", color: "#F7F6F0", padding: "66px 72px", border: "1px solid #2A3442" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <img src={yorksteadDarkLogoDataUri} width={44} height={44} alt="" style={{ objectFit: "contain" }} />
          <div style={{ display: "flex", alignItems: "center", fontSize: 24, fontWeight: 700, letterSpacing: 7 }}>{brand.wordmark}<span style={{ color: "#0A84FF" }}>{brand.domainSuffix}</span></div>
        </div>
        <div style={{ display: "flex", padding: "10px 16px", border: "1px solid #2A3442", borderRadius: 8, color: "#9AA4B2", fontSize: 14, letterSpacing: 3 }}>DENVER, COLORADO</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 1040 }}>
        <div style={{ color: "#0A84FF", fontSize: 19, letterSpacing: 5, textTransform: "uppercase" }}>Estate Closeout · TicketWrap · YardPass · ReworkFlow</div>
        <div style={{ display: "flex", marginTop: 26, fontSize: 68, fontWeight: 700, letterSpacing: -3, lineHeight: 1.03 }}>{brand.promise}</div>
        <div style={{ display: "flex", marginTop: 24, maxWidth: 920, color: "#9AA4B2", fontSize: 27, lineHeight: 1.35 }}>{brand.audienceLine}</div>
      </div>
      <div style={{ display: "flex", gap: 26, color: "#F7F6F0", fontSize: 14, letterSpacing: 3 }}>{brand.serviceSignals.map((signal, index) => <span key={signal} style={{ display: "flex", alignItems: "center", gap: 26 }}><span>{signal.toUpperCase()}</span>{index < brand.serviceSignals.length - 1 ? <span style={{ color: "#2A3442" }}>/</span> : null}</span>)}</div>
    </div>,
    size,
  );
}
