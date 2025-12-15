import React, { useEffect, useState } from 'react'

const DarkLightTheme = () => {
  
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  )
   

    useEffect(() => {
      localStorage.setItem("theme", theme);
    }, [theme])

  return (
    <div>
    <h2>{theme}</h2>

    <button onClick={() => setTheme("Dark")}>Dark</button>
     <button onClick={() => setTheme("light")}>Light</button>
    </div>
  )
}

export default DarkLightTheme