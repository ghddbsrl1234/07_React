import React, { useContext } from 'react';
import { AuthContext } from './AuthContext';
import '../css/Login.css';

function Login() {
  const globalState = useContext(AuthContext);

  return (

    <section className="login-section">
      <div className="login-container">
        <h1>KH BoardProject Admin</h1>
        <h2>로그인</h2>

        <form onSubmit={globalState.handleLogin}>
          <div className="form-group">
            <label htmlFor="email">이메일:</label>
            <input
              type="email"
              id="email"
              value={globalState.email}
              required
              onChange={globalState.changeInputEmail}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">비밀번호:</label>
            <input
              type="password"
              id="password"
              value={globalState.password}
              required
              onChange={globalState.changeInputPw}
            />
          </div>

          <button type="submit">로그인</button>
        </form>
      </div>
    </section>
  );
}

export default Login;