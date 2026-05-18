function App() {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      fontSize: '3rem',
      fontWeight: 'bold',
      flexDirection: 'column',
      gap: '20px'
    }}>
      <div>Netlify 自动部署测试成功 ✅</div>
      <div style={{ fontSize: '1.2rem', fontWeight: 'normal', color: '#666' }}>
        GitHub Actions + Netlify 已打通
      </div>
    </div>
  )
}

export default App
