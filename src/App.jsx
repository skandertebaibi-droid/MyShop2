

function App() {
 
  return(
    <dir className =" contenair section">
      <span className="eybrow"> Designe System</span>
      <h1 className="text-gradient">MyShop</h1>
      <p className="muted">variable, button et animation</p>
      <p style={{display: "flex", gap: ".75rem", marginTop: "1rem", flexWrap: "wrap" }}>
        <button className="btn btn-primary">principal</button>
        <button className="btn btn-outline">secondaire</button>
        <button className="btn btn-ghost">discret</button>
        <span className="badge">Nouveau</span>
      </p>
    </dir>
  )


}

export default App
