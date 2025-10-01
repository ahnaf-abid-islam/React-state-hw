import { useState } from 'react'
import './App.css'

function App() {
  const [chocolate, setChocolate] = useState({
    name: "Dark Chocolate",
    price: "$5",
    description: "Rich and bitter with 70% cocoa."
  })

  return (
    <>
      <h1>🍫 Chocolate Shop</h1>
      <p>Click the button to change Dark Chocolate into White Chocolate</p>
      <div className="card">
        <h2>{chocolate.name}</h2>
        <p>Price: {chocolate.price}</p>
        <p>{chocolate.description}</p>
        
        <button
          onClick={() => {
            if (chocolate.name === "Dark Chocolate") {
              setChocolate({
                name: "White Chocolate",
                price: "$10",
                description: "Smooth, creamy, and sweet delight."
              })
            } else {
              setChocolate({
                name: "Dark Chocolate",
                price: "$8",
                description: "Rich and bitter with 70% cocoa."
              })
            }
          }}
        >
          Change Chocolate
        </button>
      </div>
    </>
  )
}

export default App
