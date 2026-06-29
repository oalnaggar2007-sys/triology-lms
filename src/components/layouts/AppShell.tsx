export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <aside style={{
        width: "260px",
        background: "#0f172a",
        color: "white",
        padding: "20px"
      }}>
        <h2>Triology LMS</h2>
        <p style={{ opacity: 0.6 }}>Dashboard</p>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, padding: "20px" }}>
        {children}
      </main>
    </div>
  );
}