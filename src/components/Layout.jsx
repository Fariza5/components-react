function Header() {
  return (
    <header style={{
      backgroundColor: '#282c34',
      color: 'white',
      padding: '20px',
      textAlign: 'center'
    }}>
      <h1>Engineering College Portal</h1>
    </header>
  );
}

function Footer() {
  return (
    <footer style={{
      backgroundColor: '#f1f1f1',
      padding: '10px',
      textAlign: 'center',
      marginTop: '20px',
      color: '#333'
    }}>
      <p>&copy; 2024 Engineering College. All rights reserved.</p>
    </footer>
  );
}

function Layout({ children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <main style={{ flex: 1, padding: '20px' }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
