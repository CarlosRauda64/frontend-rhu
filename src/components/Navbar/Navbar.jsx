import { useState } from 'react';
import { NavLink, useNavigate, Link } from 'react-router';
import Logo from '../../assets/Logo_Empresa.png';
import { clearSession, getStoredUser } from '../../features/Auth/services/authService';

const mainNav = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/empleados', label: 'Empleados', end: true },
  { to: '/planillas', label: 'Planillas', end: true },
  { to: '/ausencias', label: 'Ausencias' },
  { to: '/usuarios', label: 'Usuarios' },
  { to: '/parametros', label: 'Parámetros' },
];

const dropdowns = [
  {
    label: 'Empleados',
    items: [
      { to: '/empleados', label: 'Control de Empleados' },
      { to: '/empleados/nuevo', label: 'Agregar Empleado' },
    ],
  },
  {
    label: 'Planillas',
    items: [
      { to: '/planillas', label: 'Gestionar Planillas' },
    ],
  },
];

function isDropdownActive(items) {
  return items.some((item) => location.pathname.startsWith(item.to));
}

export default function Navbar() {
  const navigate = useNavigate();
  const user = getStoredUser();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    clearSession();
    navigate('/login');
  };

  const toggleDropdown = (label) => {
    setOpenDropdown((current) => (current === label ? null : label));
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
            <img src={Logo} alt="La Cesta" className="h-9 w-auto" />
            <div className="flex flex-col leading-tight">
              <span className="text-base font-bold text-[#527E4B]">La Cesta</span>
              <span className="text-[10px] text-gray-500 tracking-wide">SISTEMA DE PLANILLAS</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  isActive ? 'bg-[#527E4B] text-white' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`
              }
            >
              Inicio
            </NavLink>

            {dropdowns.map((dropdown) => (
              <div key={dropdown.label} className="relative">
                <button
                  onClick={() => toggleDropdown(dropdown.label)}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors flex items-center gap-1 ${
                    isDropdownActive(dropdown.items)
                      ? 'bg-[#527E4B] text-white'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  {dropdown.label}
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openDropdown === dropdown.label && (
                  <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-md shadow-lg border border-gray-100 py-1">
                    {dropdown.items.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        onClick={() => setOpenDropdown(null)}
                        className={({ isActive }) =>
                          `block px-4 py-2 text-sm transition-colors ${
                            isActive ? 'bg-green-50 text-[#527E4B] font-medium' : 'text-gray-700 hover:bg-gray-50'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <NavLink
              to="/ausencias"
              className={({ isActive }) =>
                `px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  isActive ? 'bg-[#527E4B] text-white' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`
              }
            >
              Ausencias
            </NavLink>

            <NavLink
              to="/usuarios"
              className={({ isActive }) =>
                `px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  isActive ? 'bg-[#527E4B] text-white' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`
              }
            >
              Usuarios
            </NavLink>

            <NavLink
              to="/parametros"
              className={({ isActive }) =>
                `px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  isActive ? 'bg-[#527E4B] text-white' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`
              }
            >
              Parámetros
            </NavLink>
          </div>

          {/* User + logout */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            {user && (
              <div className="text-right leading-tight">
                <p className="text-sm font-medium text-gray-900 truncate max-w-[140px]">{user.nombre}</p>
                <p className="text-xs text-gray-500">{user.rol}</p>
              </div>
            )}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Salir
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-md"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-3 space-y-1">
            <NavLink
              to="/"
              end
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-medium ${
                  isActive ? 'bg-[#527E4B] text-white' : 'text-gray-700 hover:bg-gray-50'
                }`
              }
            >
              Inicio
            </NavLink>
            <NavLink
              to="/empleados"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-medium ${
                  isActive ? 'bg-[#527E4B] text-white' : 'text-gray-700 hover:bg-gray-50'
                }`
              }
            >
              Control de Empleados
            </NavLink>
            <NavLink
              to="/empleados/nuevo"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-medium ${
                  isActive ? 'bg-[#527E4B] text-white' : 'text-gray-700 hover:bg-gray-50'
                }`
              }
            >
              Agregar Empleado
            </NavLink>
            <NavLink
              to="/planillas"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-medium ${
                  isActive ? 'bg-[#527E4B] text-white' : 'text-gray-700 hover:bg-gray-50'
                }`
              }
            >
              Gestionar Planilla
            </NavLink>
            <NavLink
              to="/ausencias"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-medium ${
                  isActive ? 'bg-[#527E4B] text-white' : 'text-gray-700 hover:bg-gray-50'
                }`
              }
            >
              Ausencias
            </NavLink>
            <NavLink
              to="/usuarios"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-medium ${
                  isActive ? 'bg-[#527E4B] text-white' : 'text-gray-700 hover:bg-gray-50'
                }`
              }
            >
              Usuarios
            </NavLink>
            <NavLink
              to="/parametros"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-medium ${
                  isActive ? 'bg-[#527E4B] text-white' : 'text-gray-700 hover:bg-gray-50'
                }`
              }
            >
              Parámetros
            </NavLink>
            <div className="border-t border-gray-100 pt-2 mt-2">
              {user && (
                <div className="px-3 py-2">
                  <p className="text-sm font-medium text-gray-900">{user.nombre}</p>
                  <p className="text-xs text-gray-500">{user.rol}</p>
                </div>
              )}
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
