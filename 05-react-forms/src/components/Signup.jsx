import { useActionState } from 'react'
import {
  isEmail,
  isEqualsToOtherValue,
  isNotEmpty,
  hasMinLength,
} from '../util/validation.js'

export default function Signup({ onGoHome }) {
  function signupAction(prevFormState, formData) {
    const email = formData.get('email')
    const password = formData.get('password')
    const confirmPassword = formData.get('confirm-password')
    const firstName = formData.get('first-name')
    const lastName = formData.get('last-name')
    const role = formData.get('role')
    const terms = formData.get('terms')
    const acquisitionChannel = formData.getAll('acquisition')

    let errors = []

    if (!isEmail(email)) {
      errors.push('Invalid email address.')
    }

    if (!isNotEmpty(password) || !hasMinLength(password, 6)) {
      errors.push('You must provide a password with at least six characters')
    }

    if (!isEqualsToOtherValue(password, confirmPassword)) {
      errors.push('Passwords do not match.')
    }

    if (!isNotEmpty(firstName) || !isNotEmpty(lastName)) {
      errors.push('Please provide both your first and last name.')
    }

    if (!isNotEmpty(role)) {
      errors.push('Please select a role.')
    }

    if (!terms) {
      errors.push('You must agree to the terms and conditions.')
    }
    if (acquisitionChannel.length === 0) {
      errors.push('Please select at least one acquisition channel.')
    }

    if (errors.length > 0) {
      return {
        errors,
        data: {
          email,
          password,
          confirmPassword,
          firstName,
          lastName,
          role,
          terms,
          acquisitionChannel,
        },
      }
    }
    return { errors: null }
  }

  const [formState, formAction] = useActionState(signupAction, {
    errors: null,
  })

  return (
    <form action={formAction} noValidate>
      <h2>Welcome on board!</h2>
      <p>We just need a little bit of data from you to get you started 🚀</p>

      <div className="control">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          required
          defaultValue={formState.data?.email}
        />
      </div>

      <div className="control-row">
        <div className="control">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            required
            minLength={6}
            defaultValue={formState.data?.password}
          />
        </div>

        <div className="control">
          <label htmlFor="confirm-password">Confirm Password</label>
          <input
            id="confirm-password"
            type="password"
            name="confirm-password"
            required
            defaultValue={formState.data?.confirmPassword}
          />
        </div>
      </div>

      <hr />

      <div className="control-row">
        <div className="control">
          <label htmlFor="first-name">First Name</label>
          <input
            type="text"
            id="first-name"
            name="first-name"
            required
            defaultValue={formState.data?.firstName}
          />
        </div>

        <div className="control">
          <label htmlFor="last-name">Last Name</label>
          <input
            type="text"
            id="last-name"
            name="last-name"
            required
            defaultValue={formState.data?.lastName}
          />
        </div>
      </div>

      <div className="control">
        <label htmlFor="role">What best describes your role?</label>
        <select
          id="role"
          name="role"
          required
          defaultValue={formState.data?.role}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="employee">Employee</option>
          <option value="founder">Founder</option>
          <option value="other">Other</option>
        </select>
      </div>

      <fieldset>
        <legend>How did you find us?</legend>
        <div className="control">
          <input
            type="checkbox"
            id="google"
            name="acquisition"
            value="google"
            defaultChecked={formState.data?.acquisitionChannel.includes(
              'google'
            )}
          />
          <label htmlFor="google">Google</label>
        </div>

        <div className="control">
          <input
            type="checkbox"
            id="friend"
            name="acquisition"
            value="friend"
            defaultChecked={formState.data?.acquisitionChannel.includes(
              'friend'
            )}
          />
          <label htmlFor="friend">Referred by friend</label>
        </div>

        <div className="control">
          <input
            type="checkbox"
            id="other"
            name="acquisition"
            value="other"
            defaultChecked={formState.data?.acquisitionChannel.includes(
              'other'
            )}
          />
          <label htmlFor="other">Other</label>
        </div>
      </fieldset>

      <div className="control">
        <label htmlFor="terms-and-conditions">
          <input
            type="checkbox"
            id="terms-and-conditions"
            name="terms"
            required
            defaultChecked={formState.data?.terms}
          />
          I agree to the terms and conditions
        </label>
      </div>

      {formState.errors && (
        <ul className="error">
          {formState.errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}

      <p className="form-actions">
        <button type="button" className="button button-flat" onClick={onGoHome}>
          Go Home
        </button>
        <button type="reset" className="button button-flat">
          Reset
        </button>
        <button type="submit" className="button">
          Sign up
        </button>
      </p>
    </form>
  )
}
