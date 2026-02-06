import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema } from '../../validations/authValidation';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting }
  } = useForm({ resolver: yupResolver(loginSchema), mode: 'onChange' });

  const onSubmit = async (values) => {
    await login(values);
    navigate('/dashboard');
  };

  return (
    <div className="app-shell flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white/70 p-6 shadow-xl backdrop-blur dark:bg-slate-900/70">
        <h1 className="font-display text-2xl">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-500">Sign in to manage your finances</p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-semibold">Email</label>
            <input className="input-base" type="email" {...register('email')} />
            <p className="text-xs text-rose-500">{errors.email?.message}</p>
          </div>
          <div>
            <label className="text-sm font-semibold">Password</label>
            <input className="input-base" type="password" {...register('password')} />
            <p className="text-xs text-rose-500">{errors.password?.message}</p>
          </div>
          <button className="btn-primary w-full" type="submit" disabled={!isValid || isSubmitting}>
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-500">
          New here? <Link className="text-brand-600" to="/auth/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
