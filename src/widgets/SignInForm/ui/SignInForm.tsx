import { FC } from 'react';
import { LoginForm } from '../../../features/auth';

export const SignInForm: FC = () => {
	return (
		<LoginForm type='signIn'/>
	);
};