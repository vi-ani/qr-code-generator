import QRCode from "react-qr-code"

function QRDisplay({ text }) {
  if (!text) return null

  return (
    <div style={{ padding: "20px", background: "white", marginTop: "1rem" }}>
      <QRCode value={text} size={256} />
    </div>
  )
}

export default QRDisplay
