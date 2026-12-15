import { NavLink } from 'react-router-dom'
import '../styles/nav.css'
import { useTheme } from '../theme-context'

function Nav() {
    const { theme, toggleTheme } = useTheme()

    return (
        <nav className="site-nav" aria-label="Main navigation">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/about">About</NavLink>
            <button
                className="theme-toggle"
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
                {theme === 'light' ? 'Dark mode' : 'Light mode'}
            </button>
        </nav>
    );
}

export default Nav;