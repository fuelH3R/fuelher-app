import { ROUTE_LIST } from '../lib/routes'
import './BottomNav.css'

export default function BottomNav({ activeKey, onNavigate }) {
  return (
    <nav className="bottomNav" aria-label="Primary">
      {ROUTE_LIST.map((route) => {
        const isActive = route.key === activeKey
        return (
          <button
            key={route.key}
            type="button"
            className={`bottomNav__item ${isActive ? 'is-active' : ''}`}
            onClick={() => onNavigate(route.key)}
            aria-current={isActive ? 'page' : undefined}
          >
            <span className="bottomNav__label">{route.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

