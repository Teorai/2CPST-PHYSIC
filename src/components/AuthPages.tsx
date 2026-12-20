import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'
import { useAppStore } from '../store/useAppStore'
import { isEnshEmail, isValidMatricule } from '../utils/identity'

const copy = {
  fr: {
    login: 'Connexion', register: 'Créer un compte', email: 'Adresse ENSH', matricule: 'Matricule ENSH',
    password: 'Mot de passe', confirm: 'Confirmer le mot de passe', name: 'Nom complet', group: 'Groupe',
    forgot: 'Mot de passe oublié ?', submitLogin: 'Se connecter', submitRegister: 'S’inscrire',
    emailHint: 'exemple: famille.prenom@ensh.dz', verification: 'Un e-mail de vérification a été envoyé. Vérifiez aussi vos courriers indésirables.',
    privacy: 'J’accepte que mon nom, groupe, progression et XP soient enregistrés pour le fonctionnement du compte.',
    weak: 'Le mot de passe doit contenir au moins 8 caractères.',
    noAccount: 'Pas encore de compte ?', createAccount: 'Créer un compte', haveAccount: 'Déjà un compte ?', signIn: 'Se connecter'
  },
  ar: {
    login: 'تسجيل الدخول', register: 'إنشاء حساب', email: 'عنوان ENSH', matricule: 'رقم القيد ENSH',
    password: 'كلمة المرور', confirm: 'تأكيد كلمة المرور', name: 'الاسم الكامل', group: 'الفوج',
    forgot: 'نسيت كلمة المرور؟', submitLogin: 'دخول', submitRegister: 'تسجيل',
    emailHint: 'مثال: family.name@ensh.dz', verification: 'تم إرسال رابط التحقق إلى بريدك. تحقق أيضًا من مجلد الرسائل غير المرغوبة.',
    privacy: 'أوافق على حفظ اسمي وفوجي والتقدم ونقاط XP لتشغيل الحساب.',
    weak: 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.',
    noAccount: 'ليس لديك حساب بعد؟', createAccount: 'إنشاء حساب', haveAccount: 'لديك حساب بالفعل؟', signIn: 'تسجيل الدخول'
  },
  en: {
    login: 'Sign in', register: 'Create account', email: 'ENSH email', matricule: 'ENSH matricule',
    password: 'Password', confirm: 'Confirm password', name: 'Full name', group: 'Group',
    forgot: 'Forgot password?', submitLogin: 'Sign in', submitRegister: 'Register',
    emailHint: 'example: family.name@ensh.dz', verification: 'A verification email was sent. Please also check Spam.',
    privacy: 'I agree that my name, group, progress and XP will be stored to operate the account.',
    weak: 'Password must contain at least 8 characters.',
    noAccount: "Don't have an account?", createAccount: 'Create account', haveAccount: 'Already have an account?', signIn: 'Sign in'
  }
}

function messageFor(code: string, t: typeof copy.fr) {
  const fr: Record<string, string> = {
    INVALID_ENSH_EMAIL: 'Adresse ENSH invalide.', INVALID_MATRICULE: 'Le matricule doit contenir exactement 8 chiffres.',
    WEAK_PASSWORD: t.weak, EMAIL_ALREADY_USED: 'Cet e-mail est déjà utilisé.',
    MATRICULE_ALREADY_USED: 'Ce matricule est déjà associé à un compte.',
    INVALID_CREDENTIALS: 'E-mail ou mot de passe incorrect.', TOO_MANY_ATTEMPTS: 'Trop de tentatives. Réessayez plus tard.',
    NETWORK_ERROR: 'Erreur réseau. Vérifiez votre connexion.', PROFILE_CREATE_FAILED: 'Le compte a été créé mais le profil n’a pas pu être enregistré.'
  }
  const ar: Record<string, string> = {
    INVALID_ENSH_EMAIL: 'عنوان ENSH غير صالح.', INVALID_MATRICULE: 'يجب أن يتكون رقم القيد من 8 أرقام بالضبط.',
    WEAK_PASSWORD: 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.', EMAIL_ALREADY_USED: 'هذا البريد مستخدم بالفعل.',
    MATRICULE_ALREADY_USED: 'رقم القيد مرتبط بحساب آخر.', INVALID_CREDENTIALS: 'البريد أو كلمة المرور غير صحيحة.',
    TOO_MANY_ATTEMPTS: 'محاولات كثيرة جدًا. أعد المحاولة لاحقًا.', NETWORK_ERROR: 'خطأ في الشبكة. تحقق من الاتصال.',
    PROFILE_CREATE_FAILED: 'تم إنشاء الحساب لكن تعذر حفظ الملف.'
  }
  const en: Record<string, string> = {
    INVALID_ENSH_EMAIL: 'Invalid ENSH email address.', INVALID_MATRICULE: 'Matricule must contain exactly 8 digits.',
    WEAK_PASSWORD: 'Password must contain at least 8 characters.', EMAIL_ALREADY_USED: 'This email is already in use.',
    MATRICULE_ALREADY_USED: 'This matricule is already associated with an account.',
    INVALID_CREDENTIALS: 'Incorrect email or password.', TOO_MANY_ATTEMPTS: 'Too many attempts. Try again later.',
    NETWORK_ERROR: 'Network error. Check your connection.', PROFILE_CREATE_FAILED: 'The account was created but the profile could not be saved.'
  }
  const language = useAppStore.getState().language
  return (language === 'ar' ? ar : language === 'en' ? en : fr)[code] ?? code
}

export function LoginPage() {
  const language = useAppStore((s) => s.language)
  const t = copy[language]
  const user = useAuthStore((s) => s.user)
  const login = useAuthStore((s) => s.login)
  const resetPassword = useAuthStore((s) => s.resetPassword)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [notice, setNotice] = useState('')
  const navigate = useNavigate()
  if (user) return <Navigate to="/" replace />
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setNotice('')
    if (!isEnshEmail(email)) { setNotice(messageFor('INVALID_ENSH_EMAIL', t)); return }
    try { await login(email, password); navigate('/') }
    catch (error) { setNotice(messageFor((error as Error).message, t)) }
  }
  return <section className="auth-layout"><div className="panel auth-card"><span className="eyebrow">ENSH · 2CPS</span><h1>{t.login}</h1><form onSubmit={submit}><label htmlFor="login-email">{t.email}</label><input id="login-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.emailHint} /><label htmlFor="login-password">{t.password}</label><input id="login-password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /><button className="button button-primary full-button" type="submit">{t.submitLogin}</button></form><button className="text-link" type="button" onClick={async () => { try { await resetPassword(email); setNotice(copy[language].verification) } catch (error) { setNotice(messageFor((error as Error).message, t)) } }}>{t.forgot}</button><Link className="auth-switch" to="/register">{t.register}</Link>{notice && <div className="import-notice" role="alert">{notice}</div>}</div></section>
}

export function RegisterPage() {
  const language = useAppStore((s) => s.language)
  const t = copy[language]
  const theme = useAppStore((s) => s.theme)
  const register = useAuthStore((s) => s.register)
  const [name, setName] = useState('')
  const [matricule, setMatricule] = useState('')
  const [email, setEmail] = useState('')
  const [group, setGroup] = useState('Groupe 01')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [consent, setConsent] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState('')
  const navigate = useNavigate()
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setNotice('')
    if (!name.trim()) { setNotice(t.name); return }
    if (!isEnshEmail(email)) { setNotice(messageFor('INVALID_ENSH_EMAIL', t)); return }
    if (!isValidMatricule(matricule)) { setNotice(messageFor('INVALID_MATRICULE', t)); return }
    if (password.length < 8) { setNotice(t.weak); return }
    if (password !== confirm) { setNotice(t.confirm); return }
    if (!consent) { setNotice(t.privacy); return }
    try {
      await register({ name, matricule, email, group, password, language, theme })
      setNotice(t.verification)
      navigate('/login')
    } catch (error) { setNotice(messageFor((error as Error).message, t)) }
  }
  return <section className="auth-layout"><div className="panel auth-card"><span className="eyebrow">ENSH · 2CPS</span><h1>{t.register}</h1><form onSubmit={submit}><label htmlFor="register-name">{t.name}</label><input id="register-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} /><label htmlFor="register-matricule">{t.matricule}</label><input id="register-matricule" value={matricule} onChange={(e) => setMatricule(e.target.value.replace(/\D/g, '').slice(0, 8))} inputMode="numeric" maxLength={8} /><label htmlFor="register-email">{t.email}</label><input id="register-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.emailHint} /><label htmlFor="register-group">{t.group}</label><select id="register-group" value={group} onChange={(e) => setGroup(e.target.value)}>{Array.from({ length: 8 }, (_, i) => <option key={i} value={`Groupe ${String(i + 1).padStart(2, '0')}`}>Groupe {String(i + 1).padStart(2, '0')}</option>)}</select><label htmlFor="register-password">{t.password}</label><div className="password-field"><input id="register-password" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide' : 'Show'}>{showPassword ? 'Hide' : 'Show'}</button></div><div className="password-strength" data-strength={password.length >= 8 ? 'strong' : 'weak'} /><label htmlFor="register-confirm">{t.confirm}</label><input id="register-confirm" type={showPassword ? 'text' : 'password'} value={confirm} onChange={(e) => setConfirm(e.target.value)} /><label className="consent-row"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /><span>{t.privacy}</span></label><button className="button button-primary full-button" type="submit">{t.submitRegister}</button></form><Link className="auth-switch" to="/login">{t.login}</Link>{notice && <div className="import-notice" role="status">{notice}</div>}</div></section>
}

export function AuthEntry() {
  const language = useAppStore((s) => s.language)
  const t = copy[language]
  const theme = useAppStore((s) => s.theme)
  const user = useAuthStore((s) => s.user)
  const login = useAuthStore((s) => s.login)
  const register = useAuthStore((s) => s.register)
  const resetPassword = useAuthStore((s) => s.resetPassword)
  const navigate = useNavigate()
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [group, setGroup] = useState('Groupe 01')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState('')
  if (user) return <Navigate to="/gateway" replace />
  const switchMode = (next: 'signin' | 'signup') => { setMode(next); setNotice('') }
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setNotice('')
    if (!email.trim().toLowerCase().endsWith('@ensh.dz')) { setNotice(messageFor('INVALID_ENSH_EMAIL', t)); return }
    if (mode === 'signup') {
      if (!name.trim()) { setNotice(t.name); return }
      if (password.length < 8) { setNotice(t.weak); return }
      if (password !== confirm) { setNotice(t.confirm); return }
      try { await register({ name, matricule: '', email, group, password, language, theme }); setNotice(t.verification); navigate('/gateway') }
      catch (error) { setNotice(messageFor((error as Error).message, t)) }
      return
    }
    try { await login(email, password); navigate('/gateway') }
    catch (error) { setNotice(messageFor((error as Error).message, t)) }
  }
  return <section className="auth-layout"><div className="panel auth-card"><span className="eyebrow">ENSH · 2CPS</span><h1>{mode === 'signin' ? t.login : t.register}</h1><div className="auth-mode-toggle" role="group" aria-label={t.login}><button type="button" className={mode === 'signin' ? 'active' : ''} onClick={() => switchMode('signin')}>{t.login}</button><button type="button" className={mode === 'signup' ? 'active' : ''} onClick={() => switchMode('signup')}>{t.register}</button></div><form onSubmit={submit}>{mode === 'signup' ? <><label htmlFor="entry-name">{t.name}</label><input id="entry-name" autoComplete="name" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} /></> : null}<label htmlFor="entry-email">{t.email}</label><input id="entry-email" autoComplete="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.emailHint} />{mode === 'signup' ? <><label htmlFor="entry-group">{t.group}</label><select id="entry-group" value={group} onChange={(e) => setGroup(e.target.value)}>{Array.from({ length: 8 }, (_, i) => <option key={i} value={`Groupe ${String(i + 1).padStart(2, '0')}`}>Groupe {String(i + 1).padStart(2, '0')}</option>)}</select></> : null}<label htmlFor="entry-password">{t.password}</label><div className="password-field"><input id="entry-password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} />          <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide' : 'Show'}>{showPassword ? 'Hide' : 'Show'}</button></div>{mode === 'signup' ? <><label htmlFor="entry-confirm">{t.confirm}</label><input id="entry-confirm" autoComplete="new-password" type={showPassword ? 'text' : 'password'} value={confirm} onChange={(e) => setConfirm(e.target.value)} /></> : null}<button className="button button-primary full-button" type="submit">{mode === 'signin' ? t.submitLogin : t.submitRegister}</button></form>{mode === 'signin' ? <><button className="text-link" type="button" onClick={async () => { try { await resetPassword(email); setNotice(copy[language].verification) } catch (error) { setNotice(messageFor((error as Error).message, t)) } }}>{t.forgot}</button><p className="auth-switch-line">{t.noAccount} <button className="text-link" type="button" onClick={() => switchMode('signup')}>{t.createAccount}</button></p></> : <p className="auth-switch-line">{t.haveAccount} <button className="text-link" type="button" onClick={() => switchMode('signin')}>{t.signIn}</button></p>}{notice && <div className="import-notice" role="alert">{notice}</div>}</div></section>
}
