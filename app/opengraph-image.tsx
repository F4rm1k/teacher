import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Артём - репетитор по математике онлайн";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          width: "100%",
          height: "100%",
          background: "#0F1F3D",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              width: "6px",
              height: "48px",
              background: "#E07B39",
              borderRadius: "3px",
            }}
          />
          <span
            style={{ color: "#E07B39", fontSize: "20px", fontWeight: 700 }}
          >
            Репетитор по математике
          </span>
        </div>
        <h1
          style={{
            color: "#FFFFFF",
            fontSize: "56px",
            fontWeight: 800,
            lineHeight: 1.1,
            margin: "0 0 24px 0",
            maxWidth: "800px",
          }}
        >
          Артём Чернов
        </h1>
        <p
          style={{
            color: "#94a3b8",
            fontSize: "24px",
            margin: "0 0 48px 0",
            maxWidth: "700px",
            lineHeight: 1.4,
          }}
        >
          ЕГЭ профиль и база, ОГЭ. Действующий эксперт ЕГЭ. Онлайн по всей России.
        </p>
        <div style={{ display: "flex", gap: "24px" }}>
          {["Средний балл 86,8", "100 и 98 на своём ЕГЭ", "300+ учеников"].map(
            (text) => (
              <div
                key={text}
                style={{
                  background: "#1B3A6B",
                  color: "#FFFFFF",
                  padding: "12px 20px",
                  borderRadius: "8px",
                  fontSize: "16px",
                  fontWeight: 600,
                }}
              >
                {text}
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}
