import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()
  const [clientes, setClientes] = useState([])
  const [busca, setBusca] = useState('')
  const [msg, setMsg] = useState('')
  const [form, setForm] = useState({
    id: '',
    nome: '',
    email: '',
    celular: '',
    obs: '',
  })

  useEffect(() => {
    const logged =
      sessionStorage.getItem('session_user') ||
      localStorage.getItem('session_user')
    if (!logged) {
      navigate('/login')
    }

    const saved = localStorage.getItem('clientes')
    if (saved) {
      setClientes(JSON.parse(saved))
    }
  }, [navigate])

  const saveToStorage = (data) => {
    localStorage.setItem('clientes', JSON.stringify(data))
  }

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setMsg('')

    if (!form.nome || !form.email || !form.celular) {
      return setMsg('Preencha os campos obrigatórios.')
    }

    if (form.id) {
      const updated = clientes.map((c) =>
        c.id === form.id ? { ...form } : c
      )
      setClientes(updated)
      saveToStorage(updated)
      setMsg('Cliente atualizado!')
    } else {
      const novo = { ...form, id: Date.now().toString() }
      const updated = [...clientes, novo]
      setClientes(updated)
      saveToStorage(updated)
      setMsg('Cliente cadastrado!')
    }

    limparForm()
  }

  const limparForm = () => {
    setForm({ id: '', nome: '', email: '', celular: '', obs: '' })
    setMsg('')
  }

  const editar = (cliente) => {
    setForm(cliente)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const excluir = (id) => {
    if (!confirm('Deseja excluir este cliente?')) return
    const updated = clientes.filter((c) => c.id !== id)
    setClientes(updated)
    saveToStorage(updated)
    setMsg('Cliente excluído.')
  }

  const sair = () => {
    localStorage.removeItem('session_user')
    sessionStorage.removeItem('session_user')
    navigate('/login')
  }

  const clientesFiltrados = clientes.filter(
    (c) =>
      c.nome.toLowerCase().includes(busca.toLowerCase()) ||
      c.email.toLowerCase().includes(busca.toLowerCase())
  )

  return (
    <>
      <header className="app-header">
        <h1>Cadastro de Clientes</h1>
        <button onClick={sair}>Sair</button>
      </header>

      <section className="card-dash">
        <h2>Novo / Editar Cliente</h2>
        <form id="formCliente" onSubmit={handleSubmit}>
          <input type="hidden" id="id" value={form.id} />
          <div className="grid">
            <label>
              Nome*
              <input
                id="nome"
                type="text"
                placeholder="Maria Silva"
                value={form.nome}
                onChange={handleInputChange}
                required
              />
            </label>
            <label>
              E-mail*
              <input
                id="email"
                type="email"
                placeholder="maria@exemplo.com"
                value={form.email}
                onChange={handleInputChange}
                required
              />
            </label>
            <label>
              Celular*
              <input
                id="celular"
                type="text"
                placeholder="(82) 99999-9999"
                value={form.celular}
                onChange={handleInputChange}
                required
              />
            </label>
          </div>
          <label>
            Observações
            <textarea
              id="obs"
              rows="2"
              placeholder="Notas rápidas..."
              value={form.obs}
              onChange={handleInputChange}
            ></textarea>
          </label>

          <div className="actions">
            <button type="submit">Salvar</button>
            <button type="button" onClick={limparForm} className="secondary">
              Limpar
            </button>
          </div>
          {msg && <p className="msg">{msg}</p>}
        </form>
      </section>

      <section className="card-dash">
        <h2>Clientes</h2>
        <div className="toolbar">
          <input
            id="busca"
            type="search"
            placeholder="Buscar por nome ou email..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>E-mail</th>
              <th>Celular</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {clientesFiltrados.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center' }}>
                  Nenhum cliente cadastrado
                </td>
              </tr>
            ) : (
              clientesFiltrados.map((c) => (
                <tr key={c.id}>
                  <td>{c.nome}</td>
                  <td>{c.email}</td>
                  <td>{c.celular}</td>
                  <td>
                    <button onClick={() => editar(c)} className="small">
                      Editar
                    </button>{' '}
                    <button
                      onClick={() => excluir(c.id)}
                      className="small warning"
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>

      <footer className="app-footer">
        <small>MVP – Projeto Integrador (UC1)</small>
      </footer>
    </>
  )
}

export default Dashboard