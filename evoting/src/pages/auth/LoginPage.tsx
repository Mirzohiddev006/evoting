import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Vote, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'
import { Button, Input, Card, CardContent } from '@/components/ui'
import { useAuthStore } from '@/store/authStore'
import { authApi } from '@/api/auth.api'
import toast from 'react-hot-toast'

const schema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'At least 6 characters required'),
})
type FormData = z.infer<typeof schema>

export default function LoginPage() {
  const navigate = useNavigate()
  const { setAuth } = useAuthStore()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      const res = await authApi.login(data)
      setAuth(res.user, res.token)
      toast.success(`Welcome back, ${res.user.name.split(' ')[0]}!`)
      navigate(res.user.role === 'admin' ? '/admin' : '/dashboard')
    } catch (err: any) {
      toast.error(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const fillDemo = (role: 'admin' | 'user') => {
    const email = role === 'admin' ? 'alice@example.com' : 'bob@example.com'
    setValue('email', email)
    setValue('password', 'password123')
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: 'var(--background)' }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(ellipse, var(--primary)/8% 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
      </div>

      <div className="relative w-full max-w-[400px] animate-fade-in-up">
        {/* Logo */}
        <div className="flex flex-col items-center mb-7">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow-lg"
            style={{ background: 'var(--primary)' }}
          >
            <Vote className="w-6 h-6" style={{ color: 'var(--primary-foreground)' }} />
          </div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--foreground)' }}>Welcome back</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
            Sign in to your EVote account
          </p>
        </div>

        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                leftIcon={<Mail className="w-4 h-4" />}
                error={errors.email?.message}
                {...register('email')}
              />

              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  leftIcon={<Lock className="w-4 h-4" />}
                  error={errors.password?.message}
                  {...register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(v => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 transition-colors"
                  style={{
                    top: errors.password ? '32px' : '31px',
                    color: 'var(--muted-foreground)',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--foreground)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--muted-foreground)' }}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <Button type="submit" className="w-full gap-2" loading={loading} size="lg">
                Sign In
                {!loading && <ArrowRight className="w-4 h-4" />}
              </Button>
            </form>

            {/* Demo accounts */}
            <div
              className="mt-5 p-3.5 rounded-xl"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
              }}
            >
              <p className="text-xs font-semibold mb-2.5" style={{ color: 'var(--muted-foreground)' }}>
                DEMO ACCOUNTS
              </p>
              <div className="flex gap-2">
                {(['admin', 'user'] as const).map(role => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => fillDemo(role)}
                    className="flex-1 text-xs py-1.5 px-2 rounded-lg font-medium transition-all duration-150 capitalize"
                    style={{
                      background: 'var(--accent)',
                      color: 'var(--foreground)',
                      border: '1px solid var(--border)',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'var(--primary)'
                      ;(e.currentTarget as HTMLElement).style.color = 'var(--primary)'
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
                      ;(e.currentTarget as HTMLElement).style.color = 'var(--foreground)'
                    }}
                  >
                    Fill {role}
                  </button>
                ))}
              </div>
              <p className="text-[11px] mt-2" style={{ color: 'var(--muted-foreground)' }}>
                Password: any 6+ characters
              </p>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-sm mt-5" style={{ color: 'var(--muted-foreground)' }}>
          Don't have an account?{' '}
          <Link
            to="/register"
            className="font-semibold transition-colors"
            style={{ color: 'var(--primary)' }}
          >
            Create one
          </Link>
        </p>
      </div>
    </div>
  )
}
