
import './Login.css'

function Login() {
  return (
    <div className="login-container">
      <h2>Welcome Back!</h2>
      <p>Login to your NexaCart account</p>

      <form>
        <input
          type="email"
          placeholder="Enter your email"
        />

        <input
          type="password"
          placeholder="Enter your password"
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;