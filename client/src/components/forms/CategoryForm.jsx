import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { categorySchema } from '../../validations/categoryValidation';

const CategoryForm = ({ onSubmit, defaultValues, loading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, submitCount }
  } = useForm({
    resolver: yupResolver(categorySchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: {
      name: defaultValues?.name || '',
      color: defaultValues?.color || '#3b82f6'
    }
  });

  const showError = (field) => (errors[field] && (submitCount > 0 || errors[field].type));

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="text-sm font-semibold">Name</label>
        <input className="input-base" {...register('name')} />
        {showError('name') ? <p className="text-xs text-rose-500">{errors.name?.message}</p> : null}
      </div>
      <div>
        <label className="text-sm font-semibold">Color</label>
        <input className="input-base h-10" type="color" {...register('color')} />
        {showError('color') ? <p className="text-xs text-rose-500">{errors.color?.message}</p> : null}
      </div>
      <div className="flex justify-end">
        <button className="btn-primary" type="submit" disabled={!isValid || loading}>
          {loading ? 'Saving...' : 'Save Category'}
        </button>
      </div>
    </form>
  );
};

export default CategoryForm;
