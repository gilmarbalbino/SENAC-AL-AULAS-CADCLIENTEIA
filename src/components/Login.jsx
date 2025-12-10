import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

const MOCK_USER = {
  email: 'marcio.coutinho@al.senac.br',
  senha: '123456',
}

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [lembrar, setLembrar] = useState(false)
  const [mostrarSenha, setMostrarSenha] = useState(false)
  const [msg, setMsg] = useState({ texto: '', tipo: '' })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const logged =
      sessionStorage.getItem('session_user') ||
      localStorage.getItem('session_user')
    if (logged) {
      navigate('/dashboard')
    }
  }, [navigate])

  const preencherExemplo = (e) => {
    e.preventDefault()
    setEmail(MOCK_USER.email)
    setSenha(MOCK_USER.senha)
    setMsg({ texto: 'Credenciais de exemplo preenchidas.', tipo: 'ok' })
  }

  const emailValido = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMsg({ texto: '', tipo: '' })

    if (!email || !senha) {
      return setMsg({ texto: 'Informe e-mail e senha.', tipo: 'erro' })
    }
    if (!emailValido(email)) {
      return setMsg({ texto: 'Informe um e-mail válido.', tipo: 'erro' })
    }

    setLoading(true)

    await new Promise((r) => setTimeout(r, 400))

    if (email !== MOCK_USER.email || senha !== MOCK_USER.senha) {
      setLoading(false)
      return setMsg({
        texto: 'Credenciais inválidas. Dica: use o botão "Usar exemplo"',
        tipo: 'erro',
      })
    }

    const sessao = { email, ts: Date.now() }
    const payload = JSON.stringify(sessao)

    if (lembrar) {
      localStorage.setItem('session_user', payload)
    } else {
      sessionStorage.setItem('session_user', payload)
    }

    setMsg({ texto: 'Login realizado!', tipo: 'ok' })
    navigate('/dashboard')
  }

  return (
    <main className="container">
      <section className="card">
        <header className="header">
          <h1>Entrar</h1>
          <p>Acesse o sistema de cadastro de clientes</p>
        </header>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="username"
            placeholder="voce@empresa.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="senha">Senha</label>
          <div className="password-field">
            <input
              id="senha"
              type={mostrarSenha ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Sua senha"
              minLength="6"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setMostrarSenha(!mostrarSenha)}
              aria-label="Mostrar/ocultar senha"
            >
              {mostrarSenha ? '🙈' : '👁️'}
            </button>
          </div>

          <div className="row">
            <label className="remember">
              <input
                type="checkbox"
                checked={lembrar}
                onChange={(e) => setLembrar(e.target.checked)}
              />
              Manter-me conectado
            </label>
            <a
              className="help"
              href="#"
              onClick={preencherExemplo}
              title="Preencher credenciais de exemplo"
            >
              Usar exemplo
            </a>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
          {msg.texto && (
            <p className={`msg ${msg.tipo}`} role="alert" aria-live="polite">
              {msg.texto}
            </p>
          )}
        </form>

        <footer className="footer">
          <small>MVP • Projeto Integrador (UC1)</small>
        </footer>
      </section>
    </main>
  )
}

export default Login