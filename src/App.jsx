import React, { useState, useEffect } from "react";
import "./App.css"

function App() {
  const [quotes, setQuotes] = useState([]);


  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
      .then((response) => response.json())
      .then((data) => {
    
        setQuotes(data.quotes.slice(0, 10));
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []); 

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
  <h1>List of Quotes</h1>

  {quotes.length === 0 ? (
    <p>Loading quotes...</p>
  ) : (
    quotes.map((q) => (
      <h1 key={q.id} style={{ fontSize: "18px", margin: "10px 0" }}>
        "{q.quote}" — {q.author}
      </h1>
    ))
  )}
</div>

  );
}

export default App;