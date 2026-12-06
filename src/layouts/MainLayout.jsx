
import { useRef, useState } from 'react';

import {
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom';

import Header from '../components/Header/Header.jsx';
import SideMenu from '../components/SideMenu/SideMenu.jsx';
import BottomNavigation from '../components/BottomNavigation/BottomNavigation.jsx';

import { useAuth } from '../auth/AuthContext.js';

import './MainLayout.css';

// Conservamos las opciones originales.
const MENU_OPTIONS = [
  {
    id: 'home',
    label: 'Inicio',
    path: '/home',
  },
  {
    id: 'account',
    label: 'Mi cuenta',
    path: '/cuenta',
  },
  {
    id: 'pets',
    label: 'Mis mascotas',
    path: '/mascotas',
  },
  {
    id: 'alerts',
    label: 'Comunidad y alertas',
    path: '/alertas',
  },
  {
    id: 'map',
    label: 'Mapa Pet Friendly',
    path: '/mapa',
  },
];

function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [logoutError, setLogoutError] = useState('');

  const logoutPending = useRef(false);

  const { logout } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  // Navegación del menú y cierre de sesión.
  const handleMenuSelect = async (option) => {
    if (option.id === 'logout') {
      if (logoutPending.current) return;

      logoutPending.current = true;
      setLogoutError('');
      setMenuOpen(false);

      try {
        // Solicita al backend revocar la sesión.
        await logout();

        // Regresa al login.
        navigate('/login', { replace: true });
      } catch (error) {
        setLogoutError(
          error.message ||
            'No se pudo cerrar sesión. Inténtalo nuevamente.'
        );
      } finally {
        logoutPending.current = false;
      }

      return;
    }

    // Navegación normal del menú.
    setMenuOpen(false);

    if (option.path) {
      navigate(option.path);
    }
  };

  const getActiveSection = () => {
    if (location.pathname === '/home') {
      return 'home';
    }

    if (location.pathname === '/mapa') {
      return 'map';
    }

    if (location.pathname === '/cuenta') {
      return 'settings';
    }

    if (location.pathname.startsWith('/mascotas')) {
      return 'qr';
    }

    // Alertas utiliza Home como sección activa.
    return 'home';
  };

  const handleBottomNavigation = (section) => {
    const routes = {
      home: '/home',
      qr: '/mascotas',
      map: '/mapa',
      settings: '/cuenta',
    };

    const targetRoute = routes[section];

    if (targetRoute) {
      navigate(targetRoute);
    }
  };

  return (
    <div className="main-layout">
      {/* Encabezado original */}
      <Header
        onMenuClick={() => setMenuOpen(true)}
      />

      {/* Menú lateral original */}
      {menuOpen && (
        <SideMenu
          options={MENU_OPTIONS}
          currentPath={location.pathname}
          onClose={() => setMenuOpen(false)}
          onSelect={handleMenuSelect}
        />
      )}

      {/* Contenido principal */}
      <div className="main-layout__content">
        {logoutError && (
          <p role="alert">
            {logoutError}
          </p>
        )}

        <Outlet />
      </div>

      {/* Barra inferior original */}
      <BottomNavigation
        activeSection={getActiveSection()}
        onChange={handleBottomNavigation}
      />
    </div>
  );
}

export default MainLayout;
