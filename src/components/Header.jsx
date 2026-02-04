import React from "react";
import header from '../assets/header.jpg';
import logo from '../assets/logo.png';

import { useState, useEffect } from "react";
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import { useContext } from "react";
import { UserContext } from "../context/UserContext.jsx";
import { useUser } from "../hooks/useUser.js";

const Header = () => {
  // variable de estado para abrir/cerrar el modal de login
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const { usuario, isAuthenticated, error, setError } = useContext(UserContext);
  const { logout } = useUser();

  // si error toast 3 segundos y clear error
  useEffect(() => {
    if (!error) return;
    const t = setTimeout(() => setError(null), 3000);
    return () => clearTimeout(t);
  }, [error, setError]);

  return (
    <header>
      <div class="row justify-content-between align-items-center p-4">
        <div class="col">
          <img src={logo} alt="" width="140" />
        </div>
        <div class="col text-end">
          {!isAuthenticated ? (
            <span class="d-flex align-items-center justify-content-end gap-3">
              <button class="btn btn-secondary fs-4" onClick={() => setShowRegister(true)}>
                Register
              </button>
              <button class="btn btn-secondary fs-4" onClick={() => setShowLogin(true)}>
                Login
              </button>
            </span>) : (
            <span class="d-flex align-items-center justify-content-end gap-3">
              <span className="fs-2 text-secondary">Welcome {usuario.nick}!</span>
              <button class="btn btn-secondary fs-4" onClick={logout}>
                Logout
              </button>
            </span>
          )}
        </div>
      </div>
      <section>
        <img src={header} alt="" class="img-fluid w-100" />
      </section>
      {/* Renderizado condicional del modal de login */}
      {showLogin && (
        // ponemos un fondo oscuro semi-transparente que cubre toda la pantalla
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ background: "rgba(0,0,0,0.5)", zIndex: 10 }}
          onMouseDown={() => setShowLogin(false)} // cerrar al hacer clic fuera de la modal
        >
          {/* Contenido del modal */}
          <div
            className="bg-white rounded p-4"
            style={{ width: 360, maxWidth: "95%" }}
            onMouseDown={(e) => e.stopPropagation()} // evitar cerrar al hacer clic dentro de la modal pues pasaría el evento al fondo
          >
            <Login onClose={() => setShowLogin(false)} />
          </div>
        </div>
      )}
      {/* Renderizado condicional del modal de register */}
      {showRegister && (
        // ponemos un fondo oscuro semi-transparente que cubre toda la pantalla
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ background: "rgba(0,0,0,0.5)", zIndex: 10 }}
          onMouseDown={() => setShowRegister(false)} // cerrar al hacer clic fuera de la modal
        >
          {/* Contenido del modal */}
          <div
            className="bg-white rounded p-4"
            style={{ width: 360, maxWidth: "95%" }}
            onMouseDown={(e) => e.stopPropagation()} // evitar cerrar al hacer clic dentro de la modal pues pasaría el evento al fondo
          >
            <Register onClose={() => setShowRegister(false)} />
          </div>
        </div>
      )}
      {/* Toast de errores */}
      {error && (
        <div className="alert alert-danger position-fixed top-0 start-50 translate-middle-x mt-3" role="alert">
          <div className="d-flex justify-content-between align-items-start">
            <div className="me-2">{error}</div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;