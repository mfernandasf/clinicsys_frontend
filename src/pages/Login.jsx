// src/components/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');
    setLoading(true);

    try {
      // Faz login
      await authService.login(email, senha);
      
      // Obtém dados do usuário
      const userData = await authService.getUserData();

      // Redireciona baseado no tipo de usuário
      redirectBasedOnUserType(userData.tipo_usuario);
    } catch (error) {
      setErro(error.message || 'Erro ao fazer login. Verifique suas credenciais.');
    } finally {
      setLoading(false);
    }
  };

  const redirectBasedOnUserType = (tipoUsuario) => {
    // Ajuste as rotas de acordo com os tipos de usuário do seu sistema
    const routes = {
      'admin': '/admin/dashboard',
      'medico': '/medico/dashboard',
      'paciente': '/paciente/dashboard',
      'recepcionista': '/recepcionista/dashboard',
      'default': '/dashboard'
    };

    navigate(routes[tipoUsuario] || routes.default);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>CLINICSys</span>
          </div>
        </div>

        <div className="login-content">
          <h1>Bem-vindo(a) ao ClinicSys</h1>
          <p className="subtitle">Entre com as suas credenciais</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="email"
                placeholder="Usuário"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <input
                type="password"
                placeholder="Senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
                disabled={loading}
                autoComplete="current-password"
              />
            </div>

            {erro && (
              <div className="error-message">
                {erro}
              </div>
            )}

            <div className="form-footer">
              <p className="terms-text">
                Ao acessar esta conta, você concorda com os{' '}
                <a href="/termos">Termos de Uso</a> e{' '}
                <a href="/privacidade">Política de Privacidade</a>.
              </p>
            </div>

            <button type="submit" className="btn-entrar" disabled={loading}>
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;