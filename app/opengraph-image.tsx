import { ImageResponse } from "next/og";

export const alt = "Adi Palkovic — Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#efeff1",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            backgroundColor: "#ffffff",
            border: "4px solid #1a237e",
            borderRadius: 4,
            padding: "64px 96px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 88,
              height: 88,
              borderRadius: "50%",
              backgroundColor: "#EF8070",
              color: "#ffffff",
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: 2,
              marginBottom: 32,
            }}
          >
            AP
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 700,
              color: "#1a237e",
              letterSpacing: -1,
            }}
          >
            Adi Palkovic
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontSize: 28,
              color: "#1a237e",
              opacity: 0.75,
            }}
          >
            I build things that I consider cool with AI.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
