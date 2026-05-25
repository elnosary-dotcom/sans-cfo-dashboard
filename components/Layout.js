export default function Layout({ children }) {
  return (
    <div style={{ minHeight: "100vh", background: "#f5f6fa" }}>
      <header
        style={{
          background: "#4b2e83",
          color: "white",
          padding: "16px 24px",
          fontSize: 20,
          fontWeight: 600
        }}
      >
        SANS – CFO Dashboard
      </header>

      <main style={{ padding: 24 }}>
        {children}
      </main>
    </div>
  )
}
