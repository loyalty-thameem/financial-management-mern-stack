import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { registerSchema } from '../../validations/authValidation';
import { useAuth } from '../../context/AuthContext';

const Register = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting }
  } = useForm({ resolver: yupResolver(registerSchema), mode: 'onChange' });

  const onSubmit = async (values) => {
    await registerUser(values);
    navigate('/dashboard');
  };

  return (
    <div className="app-shell flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white/70 p-6 shadow-xl backdrop-blur dark:bg-slate-900/70">
        <h1 className="font-display text-2xl">Create your account</h1>
        <p className="mt-2 text-sm text-slate-500">Start tracking income and expenses</p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-semibold">Name</label>
            <input className="input-base" {...register('name')} />
            <p className="text-xs text-rose-500">{errors.name?.message}</p>
          </div>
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
            {isSubmitting ? 'Creating...' : 'Create Account'}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-500">
          Already have an account? <Link className="text-brand-600" to="/auth/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
