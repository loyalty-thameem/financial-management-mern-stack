import * as yup from 'yup';

export const categorySchema = yup.object({
  name: yup.string().min(2, 'Name too short').required('Name is required'),
  color: yup.string().required('Color is required')
});
