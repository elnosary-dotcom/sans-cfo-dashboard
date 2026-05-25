import Layout from "../components/Layout"

export default function Home() {
  return (
    <Layout>
      <h2 style={{ marginBottom: 16 }}>Executive Overview</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16
        }}
      >
        <KPI title="Completed" value="2" />
        <KPI title="Overdue" value="1" />
        <KPI title="Medium Risk" value="2" />
        <KPI title="Total Items" value="6" />
      </div>
    </Layout>
  )
}

function KPI({ title, value }) {
  return (
    <div
      style={{
        background: "white",
        padding: 20,
        borderRadius: 8,
        boxShadow: "0 2px 6px rgba(0,0,0,0.08)"
      }}
    >
      <div style={{ fontSize: 14, color: "#666" }}>{title}</div>
      <div style={{ fontSize: 28, fontWeight: 700 }}>{value}</div>
    </div>
  )
}
