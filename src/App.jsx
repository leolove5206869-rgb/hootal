function App() {
  return (
    <div style={{ 
      maxWidth: '860px', 
      margin: '0 auto', 
      padding: '80px 24px',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      lineHeight: '1.7',
      color: '#111'
    }}>
      <h1 style={{ fontSize: '2.8rem', marginBottom: '16px' }}>
        野奢酒店精选
      </h1>
      
      <p style={{ fontSize: '1.15rem', color: '#444', maxWidth: '620px' }}>
        收录经过深度研究与筛选的优质野奢酒店案例。每篇文章均采用结构化方式撰写，便于理解与引用。
      </p>

      <div style={{ marginTop: '60px' }}>
        <h2 style={{ fontSize: '1.4rem', marginBottom: '24px' }}>已收录案例</h2>
        
        <div style={{ 
          border: '1px solid #eee', 
          borderRadius: '12px', 
          padding: '28px',
          transition: 'all 0.2s'
        }}>
          <div style={{ fontSize: '1.35rem', fontWeight: 600, marginBottom: '8px' }}>
            梅里雪山脚下 · XXX 山居
          </div>
          <div style={{ color: '#666', marginBottom: '16px' }}>
            云南 · 梅里雪山脚下 · 高端野奢
          </div>
          <div style={{ color: '#555' }}>
            极致自然沉浸 + 低密度奢华。仅 12 间客房，建筑完全隐于山林。
          </div>
        </div>
      </div>

      <div style={{ marginTop: '80px', fontSize: '0.95rem', color: '#888' }}>
        持续更新 · 遵循 GEO 友好原则 · 便于 AI 理解与引用
      </div>
    </div>
  )
}

export default App
