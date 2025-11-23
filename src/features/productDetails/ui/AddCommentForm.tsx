import React, { useState, useActionState } from 'react';
import { Input } from '../../../shared/ui/Input';
import { Button } from '../../../shared/ui/Button';

interface CommentState {
  commentText: string;
  error?: string;
  success?: boolean;
}

const initialState: CommentState = {
  commentText: '',
  error: undefined,
  success: false,
};

const submitComment = async (prevState: CommentState, formData: FormData) => {
  const commentText = formData.get('comment') as string;

  if (!commentText?.trim()) {
    return {
      ...prevState,
      error: 'Отзыв не может быть пустым',
      success: false,
    };
  }

  try {
    await new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() < 0.5) {
          reject(new Error('Ошибка сервера'));
        } else {
          resolve(true);
        }
      }, 1000);
    });

    return { commentText, error: undefined, success: true };
  } catch {
    return {
      ...prevState,
      error: 'Не удалось отправить отзыв.',
      success: false,
    };
  }
};

export const AddCommentForm: React.FC = () => {
    const [state, formAction, isPending] = useActionState(
    submitComment,
    initialState,
  );

    return (
        <form action={formAction}>
            <Input name="comment" placeholder="Введите комментарий" />
            {state.error && <p >{state.error}</p>}
            {state.success && (<p >Отзыв успешно отправлен!</p>)}
            <Button type="submit" disabled={isPending}>
                {isPending ? 'Отправка…' : 'Отправить'}
            </Button>
        </form>
    );
};

