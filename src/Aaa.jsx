import { useState } from 'react'
import './App.css'

const Aaa = () => {
  const [nombre, setNombre] = useState('')
  const [nombres, setNombres] = useState([])

  const handleChange = (e) => {
    setNombre(e.target.value)
  }

  const handleClick = () => {
    setNombres([...nombres, nombre])
    setNombre('')
  }

  return (
    <>
      <div>
        NOMBRE:
        <input
          type="text"
          value={nombre}
          onChange={handleChange}
        />

        <button onClick={handleClick}>OK</button>

        <table>
        <thead>
          <tr>
            <th>Nombre</th>
          </tr>
        </thead>

        <tbody>
          {nombres.map((nombre, index) => (
            <tr key={index}>
              <td>{nombre}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </>
  )
}

export default Aaa