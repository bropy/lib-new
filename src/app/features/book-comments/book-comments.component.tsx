'use client';

import { FC, useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  Textarea,
  Input,
  Chip,
  Avatar,
} from '@heroui/react';
import { Send, Star } from 'lucide-react';
import * as Sentry from '@sentry/nextjs';
import { type Comment } from '@/pkg/libraries/supabase';
import { Rating } from '@/app/shared/ui/rating';
import {
  commentService,
  userService,
  type CommentFormData,
} from '@/pkg/libraries/services';

// interface
interface IProps {
  readonly bookId: string;
}

// component
export const BookComments: FC<IProps> = (props: IProps) => {
  const { bookId } = props;
  const t = useTranslations('book');
  const user = userService.getUser();
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<CommentFormData>({
    defaultValues: {
      userName: user?.name || '',
      userEmail: user?.email || '',
      content: '',
      rating: 0,
    },
    mode: 'onChange',
  });

  const watchedRating = watch('rating');

  useEffect(() => {
    const loadComments = async () => {
      try {
        setLoading(true);
        const comments = await commentService.loadComments(bookId);
        setComments(comments);
      } catch (error) {
        console.error('Error loading comments:', error);
      } finally {
        setLoading(false);
      }
    };

    loadComments();
  }, [bookId]);

  useEffect(() => {
    if (user) {
      setValue('userName', user.name);
      setValue('userEmail', user.email);
    }
  }, [user, setValue]);

  const onSubmit = async (data: CommentFormData) => {
    try {
      setSubmitting(true);

      Sentry.setUser({
        id: user?.email || data.userEmail.trim(),
        email: data.userEmail.trim(),
        username: data.userName.trim(),
      });

      if (!userService.isLoggedIn()) {
        userService.setUser({
          name: data.userName.trim(),
          email: data.userEmail.trim(),
        });
      } else {
        if (
          user &&
          (user.name !== data.userName.trim() ||
            user.email !== data.userEmail.trim())
        ) {
          userService.updateUser({
            name: data.userName.trim(),
            email: data.userEmail.trim(),
          });
        }
      }

      await commentService.submitComment(bookId, data);

      reset({
        userName: user?.name || '',
        userEmail: user?.email || '',
        content: '',
        rating: 0,
      });

      const updatedComments = await commentService.reloadComments(bookId);
      setComments(updatedComments);

      Sentry.addBreadcrumb({
        message: 'Comment submission completed successfully',
        category: 'comment',
        data: {
          bookId,
          userEmail: data.userEmail.trim(),
          contentLength: data.content.trim().length,
          hasRating: data.rating > 0,
        },
        level: 'info',
      });

      alert('Comment submitted successfully!');
    } catch (error) {
      console.error('Error submitting comment:', error);
      alert('Failed to submit comment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <Card className='w-full'>
        <CardBody className='p-6'>
          <div className='text-center'>Loading comments...</div>
        </CardBody>
      </Card>
    );
  }

  // return
  return (
    <div className='space-y-6'>
      <Card className='w-full'>
        <CardHeader>
          <h3 className='text-xl font-bold'>{t('leaveComment')}</h3>
        </CardHeader>
        <CardBody className='space-y-4'>
          <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div>
                <Input
                  label='Your Name'
                  placeholder='Enter your name'
                  {...register('userName', {
                    required: 'Name is required',
                    minLength: {
                      value: 2,
                      message: 'Name must be at least 2 characters',
                    },
                  })}
                  isInvalid={!!errors.userName}
                  errorMessage={errors.userName?.message}
                  isRequired
                />
              </div>

              <div>
                <Input
                  label='Your Email'
                  placeholder='Enter your email'
                  type='email'
                  {...register('userEmail', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    },
                  })}
                  isInvalid={!!errors.userEmail}
                  errorMessage={errors.userEmail?.message}
                  isRequired
                />
              </div>
            </div>

            <div>
              <label className='text-sm font-medium mb-2 block'>
                {t('rating')} (Optional)
              </label>

              <Rating
                value={watchedRating}
                onChange={value => setValue('rating', value)}
                size='lg'
              />
            </div>

            <div>
              <Textarea
                label='Your Comment'
                placeholder='Share your thoughts about this book...'
                {...register('content', {
                  required: 'Comment is required',
                  minLength: {
                    value: 10,
                    message: 'Comment must be at least 10 characters',
                  },
                })}
                isInvalid={!!errors.content}
                errorMessage={errors.content?.message}
                minRows={3}
                isRequired
              />
            </div>

            <Button
              type='submit'
              color='primary'
              startContent={<Send className='w-4 h-4' />}
              isLoading={submitting}
              disabled={!isValid}
            >
              {t('submitComment')}
            </Button>
          </form>
        </CardBody>
      </Card>

      <div className='space-y-4'>
        <h3 className='text-xl font-bold'>
          {t('comments')} ({comments.length})
        </h3>

        {comments.length === 0 ? (
          <Card>
            <CardBody className='text-center py-8'>
              <p className='text-default-500'>{t('noComments')}</p>
            </CardBody>
          </Card>
        ) : (
          <div className='space-y-4'>
            {comments.map(comment => (
              <Card key={comment.id}>
                <CardBody className='p-4'>
                  <div className='flex items-start gap-3'>
                    <Avatar
                      name={comment.user_name}
                      size='sm'
                      className='flex-shrink-0'
                    />
                    <div className='flex-1 space-y-2'>
                      <div className='flex items-center gap-2'>
                        <span className='font-semibold'>
                          {comment.user_name}
                        </span>
                        {comment.rating && (
                          <Chip
                            size='sm'
                            color='warning'
                            variant='flat'
                            startContent={<Star className='w-3 h-3' />}
                          >
                            {comment.rating}/5
                          </Chip>
                        )}
                        <span className='text-xs text-default-500'>
                          {formatDate(comment.created_at)}
                        </span>
                      </div>
                      <p className='text-default-700'>{comment.content}</p>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
