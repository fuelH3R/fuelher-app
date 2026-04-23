import './ScreenShell.css'

export default function ScreenShell({ title, children }) {
  return (
    <section className="screen">
      <header className="screen__header">
        <p className="screen__brand">FuelHER</p>
        <h1 className="screen__title">{title}</h1>
      </header>
      <div className="screen__content">{children}</div>
    </section>
  )
}

