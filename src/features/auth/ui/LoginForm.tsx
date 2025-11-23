import { FC, useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
	Avatar,
	Box,
	Container,
	Link,
	TextField,
	Typography,
} from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { userActions } from '../../../shared/store/slices/user';
import { useSignInMutation, useSignUpMutation } from '../../../shared/store/api/authApi';
import { FormValues } from '../utils/types';
import { formSchema } from '../utils/validator';
import { Modal } from '../../../shared/ui/Modal';

interface LoginProps {
  type: string;
}

export const LoginForm: FC<LoginProps> = ({ type }) => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
  const [text, setText] = useState<string>('');
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [signInRequestFn] = useSignInMutation();
	const [signUpRequestFn] = useSignUpMutation();
	const {
		control,
		handleSubmit,
		formState: { errors, isValid, isSubmitting, isSubmitted },
	} = useForm<FormValues>({
		defaultValues: {
			email: '',
			password: '',
		},
		resolver: yupResolver(formSchema),
	});

	const submitHandler: SubmitHandler<FormValues> = async (values) => {
    setIsOpen(true);
		try {
      let response;
      if (type == 'signIn') 
        response = await signInRequestFn(values).unwrap();
      else 
        response = await signUpRequestFn(values).unwrap();

			dispatch(userActions.setUser(response.user));
			dispatch(userActions.setAccessToken({ accessToken: response.accessToken }));
      if (type == 'signIn') 
        setText('Вы успешно авторизованы!');
      else 
        setText('Вы успешно зарегистрированы!');
		} catch (error) {
			console.log({ error });
      if (type == 'signIn') 
        setText('Не известная ошибка при авторизации пользователя');
      else 
        setText('Не известная ошибка при регистрации пользователя');
		}
	};

	return (
		<Container component='main' maxWidth='xs'>
      <Modal open={isOpen} onClose={() => {setIsOpen(false); navigate('/profile');}} text={text}/>
			<Box
				sx={{
					marginTop: 8,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
				}}>
				<Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
					<LockOutlinedIcon />
				</Avatar>
				<Typography component='h1' variant='h5'>
					{type == 'signIn' ? 'Sign In' : 'Sign Up'}
				</Typography>
				<Box
					component='form'
					onSubmit={handleSubmit(submitHandler)}
					noValidate
					sx={{ mt: 1 }}>
					<Controller
						name='email'
						control={control}
						render={({ field }) => (
							<TextField
                style={{"zIndex": 0}}
								margin='normal'
								label='Email Address'
								type='email'
								fullWidth
								required
								autoComplete='email'
								error={!!errors.email?.message}
								helperText={errors.email?.message}
								{...field}
							/>
						)}
					/>
					<Controller
						name='password'
						control={control}
						render={({ field }) => (
							<TextField
                style={{"zIndex": 0}}
								label='Password'
								type='password'
								error={!!errors.password?.message}
								helperText={errors.password?.message}
								margin='normal'
								fullWidth
								required
								{...field}
							/>
						)}
					/>

					<LoadingButton
						type='submit'
						disabled={isSubmitted && (!isValid || isSubmitting)}
						loading={isSubmitting}
						fullWidth
						variant='contained'
						sx={{ mt: 3, mb: 2 }}>
						{type == 'signIn' ? 'Sign In' : 'Sign Up'}
					</LoadingButton>
					<Box display='flex' justifyContent='center' flexGrow={1}>
						<Link component={RouterLink} to={type == 'signIn' ? '/signup' : '/signin'}>
							{type == 'signIn' ? 'SIGN UP' : 'SIGN IN'}
						</Link>
					</Box>
				</Box>
			</Box>
		</Container>
	);
};
