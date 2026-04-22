import { useState, useEffect, useRef } from 'react'
import styles from './AuthPage.module.css'
import { login, register } from '../lib/auth'

const TICKERS = ['BTC','ETH','SOL','BNB','XRP','USDT','ADA','DOGE','AVAX','DOT','MATIC','LINK','UNI','LTC','ATOM']

function MatrixCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const cols = Math.floor(canvas.width / 18)
    const drops = Array.from({ length: cols }, () => Math.random() * -100)
    const chars = '0123456789.$+-%'

    function draw() {
      ctx.fillStyle = 'rgba(245,240,232,0.13)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      drops.forEach((y, i) => {
        const isTicker = Math.random() < 0.03
        const text = isTicker
          ? TICKERS[Math.floor(Math.random() * TICKERS.length)]
          : chars[Math.floor(Math.random() * chars.length)]

        const progress = y / (canvas.height / 18)
        const alpha = Math.max(0.08, Math.min(0.9, 1 - progress * 0.6))

        if (isTicker) {
          ctx.font = '600 11px "DM Mono", monospace'
          ctx.fillStyle = `rgba(192,57,43,${alpha})`
        } else {
          ctx.font = '12px "DM Mono", monospace'
          ctx.fillStyle = `rgba(26,18,8,${alpha * 0.5})`
        }

        ctx.fillText(text, i * 18, y * 18)

        if (y * 18 > canvas.height && Math.random() > 0.975) drops[i] = 0
        else drops[i] += 0.4
      })

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className={styles.canvas} />
}

export function AuthPage({ onLogin, t, lang, onLangChange }) {
  const [mode, setMode]           = useState('login')
  const [animating, setAnimating] = useState(false)
  const [email, setEmail]         = useState('')
  const [password, setPassword]   = useState('')
  const [name, setName]           = useState('')
  const [error, setError]         = useState('')

  const isLogin = mode === 'login'

  function switchMode() {
    if (animating) return
    setAnimating(true)
    setError('')
    setTimeout(() => {
      setMode(m => m === 'login' ? 'register' : 'login')
      setAnimating(false)
    }, 380)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!email || !password) { setError(t.auth.errorEmpty); return }
    if (!isLogin && !name)   { setError(t.auth.errorName);  return }

    if (isLogin) {
      const { user, error: err } = login({ email, password })
      if (err === 'not_found')     { setError(t.auth.errorNotFound);  return }
      if (err === 'wrong_password') { setError(t.auth.errorPassword); return }
      onLogin(user)
    } else {
      const { user, error: err } = register({ name, email, password })
      if (err === 'email_taken') { setError(t.auth.errorTaken); return }
      onLogin(user)
    }
    
  }

  const formPanel = (
    <div className={`${styles.formSide} ${animating ? styles.formOut : styles.formIn}`}>
      <div className={styles.formInner}>
        <div className={styles.topBar}>
          <div className={styles.brand}>
            <span className={styles.brandLogo}>cd</span>
            <span className={styles.brandName}>Crypto<em>Dash</em></span>
          </div>
          <button
            className={styles.langBtn}
            onClick={() => onLangChange(lang === 'en' ? 'pt' : 'en')}
            aria-label="Switch language"
          >
            <span>{lang === 'en' ? '🇧🇷' : '🇺🇸'}</span>
            <span>{lang === 'en' ? 'PT' : 'EN'}</span>
          </button>
        </div>

        <div className={styles.formHead}>
          <h2 className={styles.formTitle}>
            {isLogin ? t.auth.loginTitle : t.auth.registerTitle}
          </h2>
          <p className={styles.formSub}>
            {isLogin ? t.auth.loginSub : t.auth.registerSub}
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          {!isLogin && (
            <div className={styles.field}>
              <label className={styles.label}>{t.auth.name}</label>
              <input
                className={styles.input}
                type="text"
                placeholder="Seu Nome"
                value={name}
                onChange={e => setName(e.target.value)}
                autoComplete="name"
              />
            </div>
          )}

          <div className={styles.field}>
            <label className={styles.label}>{t.auth.email}</label>
            <input
              className={styles.input}
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>{t.auth.password}</label>
            <input
              className={styles.input}
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete={isLogin ? 'current-password' : 'new-password'}
            />
          </div>

          {error && <p className={styles.errorMsg}>{error}</p>}

          <button className={styles.submit} type="submit">
            {isLogin ? t.auth.loginBtn : t.auth.registerBtn}
          </button>
        </form>

        <p className={styles.switchText}>
          {isLogin ? t.auth.noAccount : t.auth.hasAccount}{' '}
          <button className={styles.switchBtn} onClick={switchMode}>
            {isLogin ? t.auth.registerBtn : t.auth.loginBtn}
          </button>
        </p>
      </div>
    </div>
  )

  const decorPanel = (
    <div className={`${styles.decorSide} ${animating ? styles.decorOut : styles.decorIn}`}>
      <MatrixCanvas />
      <div className={styles.decorOverlay}>
        <p className={styles.decorQuote}>
          {isLogin ? t.auth.quoteLogin : t.auth.quoteRegister}
        </p>
      </div>
    </div>
  )

  return (
    <div className={`${styles.page} ${!isLogin ? styles.reversed : ''}`}>
      {formPanel}
      {decorPanel}
    </div>
  )
}