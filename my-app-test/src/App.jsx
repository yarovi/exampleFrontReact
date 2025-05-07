import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();
    if (username === "" || password === "") {
      setError("Por favor, complete todos los campos.");
    } else {
      setError("");
      alert(`Bienvenido, ${username}!`);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Bienvenido a la Empresa XYZ</h1>
        <p>
          Estamos encantados de tenerte con nosotros. Por favor, ingresa a tu
          cuenta.
        </p>
      </header>

      <div className="login-container">
        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Usuario:</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Introduce tu usuario"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Introduce tu contraseña"
              required
            />
          </div>

          {error && <p className="error">{error}</p>}

          <button type="submit" className="login-button">
            Iniciar sesión
          </button>
        </form>
      </div>

      <footer className="App-footer">
        <p>&copy; 2025 Empresa XYZ - Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default App
