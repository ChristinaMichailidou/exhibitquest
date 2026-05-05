import { forwardRef } from "react";
import QRCode from "react-qr-code";

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;

  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

const Certificate = forwardRef(function Certificate(
  {
    t,
    playerName,
    playerScore,
    playerTimeSeconds,
    currentPlayerRank,
    certificateId,
    verifyUrl,
    certificateDate,
  },
  ref,
) {
  return (
    <div
      ref={ref}
      style={{
        width: "1000px",
        minHeight: "700px",
        background: "#ffffff",
        color: "#1f2937",
        padding: "60px",
        border: "12px solid #7c3aed",
        borderRadius: "24px",
        fontFamily: "Arial, sans-serif",
        boxSizing: "border-box",
        textAlign: "center",
      }}
    >
      <p
        style={{
          fontSize: "20px",
          fontWeight: "700",
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: "#8b5cf6",
          marginBottom: "20px",
        }}
      >
        {t.certificateOfCompletion}
      </p>

      <img
        src="/images/museum-logo.png"
        alt="Museum logo"
        style={{
          width: "90px",
          height: "90px",
          objectFit: "contain",
          margin: "0 auto 20px auto",
        }}
      />

      <h2
        style={{
          fontSize: "48px",
          fontWeight: "600",
          color: "#4c1d95",
          margin: "0 0 20px 0",
        }}
      >
        ExhibitQuest
      </h2>

      <p
        style={{
          fontSize: "24px",
          marginBottom: "12px",
        }}
      >
        {t.awardedTo}
      </p>

      <h3
        style={{
          fontSize: "42px",
          fontWeight: "900",
          margin: "0 0 30px 0",
          color: "#111827",
        }}
      >
        {playerName}
      </h3>

      <p
        style={{
          fontSize: "22px",
          lineHeight: "1.6",
          maxWidth: "700px",
          margin: "0 auto 36px auto",
        }}
      >
        {t.awardText}
      </p>

      <p
        style={{
          marginTop: "12px",
          marginBottom: "12px",
          fontSize: "16px",
          color: "#6b7280",
        }}
      >
        {t.date}: {certificateDate}
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginBottom: "40px",
        }}
      >
        <div
          style={{
            background: "#ede9fe",
            borderRadius: "18px",
            padding: "20px 30px",
            minWidth: "180px",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "16px",
              color: "#6d28d9",
              fontWeight: "700",
            }}
          >
            {t.points}
          </p>
          <p
            style={{
              margin: "8px 0 0 0",
              fontSize: "34px",
              fontWeight: "900",
              color: "#2e1065",
            }}
          >
            {playerScore}
          </p>
        </div>

        <div
          style={{
            background: "#ede9fe",
            borderRadius: "18px",
            padding: "20px 30px",
            minWidth: "180px",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "16px",
              color: "#6d28d9",
              fontWeight: "700",
            }}
          >
            {t.time}
          </p>
          <p
            style={{
              margin: "8px 0 0 0",
              fontSize: "34px",
              fontWeight: "900",
              color: "#2e1065",
            }}
          >
            {formatTime(playerTimeSeconds)}
          </p>
        </div>

        <div
          style={{
            background: "#fef3c7",
            borderRadius: "18px",
            padding: "20px 30px",
            minWidth: "180px",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "16px",
              color: "#a16207",
              fontWeight: "700",
            }}
          >
            {t.rank}
          </p>
          <p
            style={{
              margin: "8px 0 0 0",
              fontSize: "34px",
              fontWeight: "900",
              color: "#78350f",
            }}
          >
            {currentPlayerRank ? `#${currentPlayerRank}` : "—"}
          </p>
        </div>
      </div>

      <div style={{ marginTop: "20px" }}>
        <p
          style={{
            fontSize: "16px",
            fontWeight: "700",
            color: "#4b5563",
            marginBottom: "14px",
          }}
        >
          {t.verificationId}: {certificateId ?? "—"}
        </p>

        <div
          style={{
            background: "#ffffff",
            padding: "14px",
            display: "inline-block",
            borderRadius: "14px",
            border: "1px solid #e5e7eb",
          }}
        >
          {verifyUrl ? <QRCode value={verifyUrl} size={110} /> : null}
        </div>

        <p
          style={{
            marginTop: "10px",
            fontSize: "14px",
            color: "#6b7280",
          }}
        >
         {t.verificationQR}
        </p>
      </div>

      <p
        style={{
          marginTop: "40px",
          fontSize: "18px",
          color: "#6b7280",
        }}
      >
        ExhibitQuest Museum Experience
      </p>
    </div>
  );
});

export default Certificate;
