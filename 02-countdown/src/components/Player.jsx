import { useState, useRef } from 'react'

export default function Player() {
  const userInput = useRef() // object that holds value of a element and does not re-render
  const [nameChanged, setNameChanged] = useState(null)

  function handleSubmit() {
    setNameChanged(userInput.current.value)
    userInput.current.value = ''
  }

  return (
    <section id="player">
      <h2>Welcome {nameChanged ?? 'unknown entity'}</h2>
      <p>
        <input ref={userInput} type="text" />
        <button onClick={handleSubmit}>Set Name</button>
      </p>
    </section>
  )
}
