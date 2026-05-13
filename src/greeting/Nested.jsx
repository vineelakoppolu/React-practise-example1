function Header() {
    return <header style={{ background: "#4F46E5", color: "white", padding: "16px" }}>
      <h1>My Website</h1>
    </header>
  }
  
  function Main() {
    return <main style={{ padding: "24px" }}>
      <h2>Welcome!</h2>
      <p>This is the main content area.</p>
    </main>
  }
  
  function Footer() {
    return <footer style={{ background: "#f3f4f6", padding: "16px", textAlign: "center" }}>
      <p>Made with React</p>
    </footer>
  }
  
  export default function Nested() {
    return (
      <div>
        <Header />
        <Main />
        <Footer />
      </div>
    )
  }