export default function Home({ onSelect }) {
  return (
    <form>
      <h2>Welcome!</h2>
      <p>Choose an option to get started</p>

      <p className="form-actions">
        <button
          type="button"
          className="button"
          onClick={() => onSelect('login')}>
          Login
        </button>
        <button
          type="button"
          className="button"
          onClick={() => onSelect('signup')}>
          Sign Up
        </button>
      </p>
    </form>
  )
}
