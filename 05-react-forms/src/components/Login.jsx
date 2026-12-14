import { useState } from 'react'
import Input from './Input.jsx'

export default function Login({ onGoHome }) {
  const [userData, setUserData] = useState({
    email: '',
    password: '',
  })
  const [didEdit, setdidEdit] = useState({
    email: false,
    password: false,
  })

  const emailIsInvalid = didEdit.email && !userData.email.includes('@')
  const passwordIsInvalid =
    didEdit.password && userData.password.trim().length < 6

  function handleSubmit(event) {
    event.preventDefault()
    console.log('User email: ' + userData.email)
    console.log('User passwored: ' + userData.password)
  }

  function handleUserData(identifier, event) {
    setUserData((prevValues) => ({
      ...prevValues,
      [identifier]: event.target.value,
    }))
    setdidEdit((prevEdit) => ({
      ...prevEdit,
      [identifier]: false,
    }))
  }

  function handleInputBlur(identifier) {
    setdidEdit((prevEdit) => ({
      ...prevEdit,
      [identifier]: true,
    }))
  }
  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <Input
          label="Email"
          id="email"
          type="email"
          name="email"
          onBlur={() => handleInputBlur('email')}
          onChange={(event) => handleUserData('email', event)}
          value={userData.email}
          error={emailIsInvalid && 'Please enter a valid email.'}
        />
        <Input
          label="Password"
          id="password"
          type="password"
          name="password"
          onBlur={() => handleInputBlur('password')}
          onChange={(event) => handleUserData('password', event)}
          value={userData.password}
          error={passwordIsInvalid && 'Please enter a valid password.'}
        />
      </div>

      <p className="form-actions">
        <button type="button" className="button button-flat" onClick={onGoHome}>
          Go Home
        </button>
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  )
}
