import { Outlet, NavLink } from 'react-router-dom'

function Layout() {
  return (
    <>
      <header className="header">
        <div className="header-content">
          <h1>AniList</h1>
          <nav className="nav">
            <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
              Поиск
            </NavLink>
            <NavLink to="/favorites" className={({ isActive }) => isActive ? 'active' : ''}>
              Избранное
            </NavLink>
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default Layout
