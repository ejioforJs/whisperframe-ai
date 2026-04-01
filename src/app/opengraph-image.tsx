import { ImageResponse } from "next/og";

export const alt = "Whisperframe AI launch rehearsal studio preview";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "radial-gradient(circle at top left, rgba(91, 214, 195, 0.22), transparent 32%), radial-gradient(circle at 86% 0%, rgba(246, 160, 95, 0.18), transparent 28%), linear-gradient(180deg, #081319 0%, #091116 45%, #060d11 100%)",
          color: "#f3f8f6",
          padding: "56px",
          fontFamily: "Avenir Next, Segoe UI, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              height: "56px",
              width: "56px",
              borderRadius: "18px",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(91, 214, 195, 0.12)",
              border: "1px solid rgba(91, 214, 195, 0.28)",
              fontSize: "24px",
              fontWeight: 700,
              color: "#5bd6c3",
            }}
          >
            W
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span
              style={{
                fontSize: "20px",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#5bd6c3",
              }}
            >
              Whisperframe AI
            </span>
            <span
              style={{
                fontSize: "24px",
                color: "rgba(243, 248, 246, 0.75)",
              }}
            >
              Launch rehearsal for AI-native teams
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "860px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "12px",
            }}
          >
            {["scenario presets", "pressure scoring", "launch brief"].map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  borderRadius: "999px",
                  border: "1px solid rgba(230, 242, 239, 0.12)",
                  background: "rgba(255, 255, 255, 0.04)",
                  padding: "10px 18px",
                  fontSize: "20px",
                  color: "rgba(243, 248, 246, 0.72)",
                }}
              >
                {item}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            <div
              style={{
                fontSize: "78px",
                lineHeight: 0.95,
                fontWeight: 700,
                letterSpacing: "-0.05em",
                maxWidth: "820px",
              }}
            >
              Hear the conversation your launch will trigger before it goes live.
            </div>
            <div
              style={{
                fontSize: "30px",
                lineHeight: 1.35,
                color: "rgba(243, 248, 246, 0.82)",
                maxWidth: "880px",
              }}
            >
              Pressure-test product launches with simulated reactions across customers, support,
              and leadership before announcement day.
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <span
              style={{
                fontSize: "18px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(243, 248, 246, 0.56)",
              }}
            >
              Current rehearsal signal
            </span>
            <span
              style={{
                fontSize: "28px",
                color: "#f6a05f",
              }}
            >
              Ambition is not the problem. Untranslated ambition is.
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: "10px",
            }}
          >
            <span
              style={{
                fontSize: "18px",
                color: "rgba(243, 248, 246, 0.58)",
              }}
            >
              whisperframe-ai.vercel.app
            </span>
            <div
              style={{
                display: "flex",
                gap: "10px",
              }}
            >
              {["customers", "support", "leadership"].map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    borderRadius: "999px",
                    background: "rgba(246, 160, 95, 0.12)",
                    border: "1px solid rgba(246, 160, 95, 0.24)",
                    padding: "10px 16px",
                    fontSize: "18px",
                    color: "#f6a05f",
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
