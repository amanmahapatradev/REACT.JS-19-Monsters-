import React, { useState } from 'react'
import './Form.css'

const Form = () => {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  const [errorUserName, setErrorUserName] = useState('')
  const [errorEmail, setErrorEmail] = useState('')
  const [errorPassword, setErrorPassword] = useState('')
  const [errorConfirmPassword, setErrorConfirmPassword] = useState('')

  const [userColor, setUserColor] = useState('')
  const [emailColor, setEmailColor] = useState('')
  const [passwordColor, setPasswordColor] = useState('')
  const [confirmPasswordColor, setConfirmPasswordColor] = useState('')

  const validate = e => {
    e.preventDefault()
    let isValid = true

    if (username.length > 8) {
      setErrorUserName('')
      setUserColor('#10b981')
    } else {
      setErrorUserName('Full Name must be at least 8 characters long')
      setUserColor('#f43f5e')
      isValid = false
    }

    if (email.includes('@gmail') || (email.includes('@') && email.includes('.'))) {
      setErrorEmail('')
      setEmailColor('#10b981')
    } else {
      setErrorEmail('Valid email address required (e.g. name@domain.com)')
      setEmailColor('#f43f5e')
      isValid = false
    }

    if (password.length > 8) {
      setErrorPassword('')
      setPasswordColor('#10b981')
    } else {
      setErrorPassword('Password must be at least 8 characters long')
      setPasswordColor('#f43f5e')
      isValid = false
    }

    if (password !== '' && password === confirmPassword) {
      setErrorConfirmPassword('')
      setConfirmPasswordColor('#10b981')
    } else {
      setErrorConfirmPassword("Passwords do not match")
      setConfirmPasswordColor('#f43f5e')
      isValid = false
    }

    if (isValid) {
      console.log('Luxury Authentication Approved:', { username, email, rememberMe })
    }
  }

  return (
    <div className='luxury-page-wrapper'>
      {/* Ambient warm champagne candlelight glow orbs */}
      <div className='luxury-ambient-glow glow-top'></div>
      <div className='luxury-ambient-glow glow-bottom'></div>

      {/* Main Luxury Obsidian & Gold Card */}
      <div className='card luxury-card'>
        {/* Polished Gold Laser Accent Line */}
        <div className='gold-trim-bar'></div>

        {/* Card Header & Brand Emblem Banner */}
        <div className='card-image luxury-banner'>
          <div className='crest-emblem'>
            <svg
              className='crest-svg'
              viewBox='0 0 48 48'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <defs>
                <linearGradient id='goldGrad' x1='0%' y1='0%' x2='100%' y2='100%'>
                  <stop offset='0%' stopColor='#fbe092' />
                  <stop offset='50%' stopColor='#d4af37' />
                  <stop offset='100%' stopColor='#9d771b' />
                </linearGradient>
              </defs>
              {/* Outer Luxury Diamond Crest */}
              <polygon
                points='24,4 44,24 24,44 4,24'
                stroke='url(#goldGrad)'
                strokeWidth='1.8'
                fill='none'
              />
              <polygon
                points='24,10 38,24 24,38 10,24'
                stroke='#d4af37'
                strokeWidth='1'
                strokeOpacity='0.5'
                fill='none'
              />
              {/* Crown / Monogram Apex */}
              <path
                d='M18 20L24 14L30 20L28 29H20L18 20Z'
                stroke='url(#goldGrad)'
                strokeWidth='1.5'
                fill='rgba(212, 175, 55, 0.12)'
              />
              <circle cx='24' cy='24' r='2' fill='#fbe092' />
            </svg>
          </div>
          <span className='luxury-badge'>PRIVATE CLIENT PORTAL</span>
          <h1 className='luxury-title'>Exclusive Registry</h1>
          <p className='luxury-subtitle'>Enter your credentials to access the vault</p>
        </div>

        {/* Luxury Form Inputs */}
        <form onSubmit={validate}>
          {/* Full Name */}
          <div className='field-container'>
            <label className='field-label' htmlFor='name-input'>
              Full Legal Name
            </label>
            <div className='input-box'>
              <svg className='field-icon' viewBox='0 0 24 24' fill='none' stroke='currentColor'>
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='1.5'
                  d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
                />
              </svg>
              <input
                id='name-input'
                type='text'
                placeholder='Alexander Montgomery'
                style={{ borderColor: userColor }}
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
            </div>
            {errorUserName && <p className='error'>{errorUserName}</p>}
          </div>

          {/* Email */}
          <div className='field-container'>
            <label className='field-label' htmlFor='email-input'>
              Corporate or Personal Email
            </label>
            <div className='input-box'>
              <svg className='field-icon' viewBox='0 0 24 24' fill='none' stroke='currentColor'>
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='1.5'
                  d='M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
                />
              </svg>
              <input
                id='email-input'
                type='email'
                placeholder='montgomery@maison.com'
                style={{ borderColor: emailColor }}
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
            {errorEmail && <p className='error'>{errorEmail}</p>}
          </div>

          {/* Password */}
          <div className='field-container'>
            <label className='field-label' htmlFor='password-input'>
              Master Security Key
            </label>
            <div className='input-box'>
              <svg className='field-icon' viewBox='0 0 24 24' fill='none' stroke='currentColor'>
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='1.5'
                  d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
                />
              </svg>
              <input
                id='password-input'
                type={showPassword ? 'text' : 'password'}
                placeholder='••••••••••••'
                style={{ borderColor: passwordColor }}
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <button
                type='button'
                className='eye-toggle-btn'
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? 'Hide security key' : 'Show security key'}
              >
                {showPassword ? (
                  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth='1.5'
                      d='M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18'
                    />
                  </svg>
                ) : (
                  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth='1.5'
                      d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
                    />
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth='1.5'
                      d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'
                    />
                  </svg>
                )}
              </button>
            </div>
            {errorPassword && <p className='error'>{errorPassword}</p>}
          </div>

          {/* Confirm Password */}
          <div className='field-container'>
            <label className='field-label' htmlFor='confirm-password-input'>
              Confirm Security Key
            </label>
            <div className='input-box'>
              <svg className='field-icon' viewBox='0 0 24 24' fill='none' stroke='currentColor'>
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='1.5'
                  d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
                />
              </svg>
              <input
                id='confirm-password-input'
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder='••••••••••••'
                style={{ borderColor: confirmPasswordColor }}
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
              />
              <button
                type='button'
                className='eye-toggle-btn'
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                title={showConfirmPassword ? 'Hide security key' : 'Show security key'}
              >
                {showConfirmPassword ? (
                  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth='1.5'
                      d='M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18'
                    />
                  </svg>
                ) : (
                  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth='1.5'
                      d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
                    />
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth='1.5'
                      d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'
                    />
                  </svg>
                )}
              </button>
            </div>
            {errorConfirmPassword && <p className='error'>{errorConfirmPassword}</p>}
          </div>

          {/* Luxury Remember Session / Concierge Link */}
          <div className='luxury-options-row'>
            <label className='luxury-checkbox-container'>
              <input
                type='checkbox'
                checked={rememberMe}
                onChange={e => setRememberMe(e.target.checked)}
              />
              <span className='luxury-checkmark'></span>
              <span className='luxury-checkbox-text'>Trusted Device</span>
            </label>
            <a href='#concierge' className='luxury-forgot-link' onClick={e => e.preventDefault()}>
              Recovery Concierge
            </a>
          </div>

          {/* Pure Champagne Gold CTA Button */}
          <button className='submit-btn' type='submit' onClick={validate}>
            <span>AUTHENTICATE & ENTER</span>
            <svg className='gold-btn-arrow' viewBox='0 0 20 20' fill='currentColor'>
              <path
                fillRule='evenodd'
                d='M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z'
                clipRule='evenodd'
              />
            </svg>
          </button>
        </form>

        {/* Exclusive Membership Concierge Footer */}
        <div className='luxury-footer'>
          <span>By invitation only. </span>
          <a href='#concierge' className='luxury-inquiry-link' onClick={e => e.preventDefault()}>
            Request Private Membership
          </a>
        </div>
      </div>
    </div>
  )
}

export default Form