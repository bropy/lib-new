import * as Sentry from '@sentry/nextjs';
import {
  supabase,
  type Comment,
  type CommentInsert,
} from '@/pkg/libraries/supabase';

export interface CommentService {
  loadComments(bookId: string): Promise<Comment[]>;
  submitComment(bookId: string, commentData: CommentFormData): Promise<void>;
  reloadComments(bookId: string): Promise<Comment[]>;
}

export interface CommentFormData {
  userName: string;
  userEmail: string;
  content: string;
  rating: number;
}

class CommentServiceImpl implements CommentService {
  async loadComments(bookId: string): Promise<Comment[]> {
    try {
      Sentry.addBreadcrumb({
        message: 'Loading comments for book',
        category: 'comment',
        data: { bookId },
        level: 'info',
      });

      const { data, error } = await supabase
        .from('comments')
        .select('*')
        .eq('book_id', bookId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error loading comments:', error);

        Sentry.captureException(error, {
          tags: {
            component: 'CommentService',
            action: 'loadComments',
            bookId,
          },
          extra: {
            supabaseError: error,
            bookId,
          },
        });
        throw error;
      }

      Sentry.addBreadcrumb({
        message: 'Comments loaded successfully',
        category: 'comment',
        data: {
          bookId,
          commentCount: data?.length || 0,
        },
        level: 'info',
      });

      return data || [];
    } catch (error) {
      console.error('Error loading comments:', error);

      Sentry.captureException(error, {
        tags: {
          component: 'CommentService',
          action: 'loadComments',
          bookId,
        },
        extra: {
          bookId,
        },
      });
      throw error;
    }
  }

  async submitComment(
    bookId: string,
    commentData: CommentFormData
  ): Promise<void> {
    try {
      Sentry.addBreadcrumb({
        message: 'Starting comment submission',
        category: 'comment',
        data: {
          bookId,
          hasRating: commentData.rating > 0,
          contentLength: commentData.content.trim().length,
        },
        level: 'info',
      });

      const newComment: CommentInsert = {
        book_id: bookId,
        user_name: commentData.userName.trim(),
        user_email: commentData.userEmail.trim(),
        content: commentData.content.trim(),
        rating: commentData.rating > 0 ? commentData.rating : undefined,
      };

      Sentry.addBreadcrumb({
        message: 'Inserting comment to database',
        category: 'database',
        data: {
          bookId,
          commentId: 'new',
          hasRating: !!newComment.rating,
        },
        level: 'info',
      });

      const { error } = await supabase
        .from('comments')
        .insert([newComment])
        .select();

      if (error) {
        console.error('Error submitting comment:', error);

        Sentry.captureException(error, {
          tags: {
            component: 'CommentService',
            action: 'submitComment',
            bookId,
            errorType: 'supabase_insert',
          },
          extra: {
            supabaseError: error,
            bookId,
            commentData: {
              user_name: newComment.user_name,
              user_email: newComment.user_email,
              content_length: newComment.content.length,
              has_rating: !!newComment.rating,
              rating_value: newComment.rating,
            },
          },
        });
        throw error;
      }

      Sentry.addBreadcrumb({
        message: 'Comment inserted successfully',
        category: 'database',
        data: { bookId },
        level: 'info',
      });
    } catch (error) {
      console.error('Error submitting comment:', error);

      Sentry.captureException(error, {
        tags: {
          component: 'CommentService',
          action: 'submitComment',
          bookId,
          errorType: 'unexpected',
        },
        extra: {
          bookId,
          formData: {
            userName: commentData.userName,
            userEmail: commentData.userEmail,
            contentLength: commentData.content.length,
            rating: commentData.rating,
          },
        },
      });
      throw error;
    }
  }

  async reloadComments(bookId: string): Promise<Comment[]> {
    try {
      const { data: updatedComments, error: reloadError } = await supabase
        .from('comments')
        .select('*')
        .eq('book_id', bookId)
        .order('created_at', { ascending: false });

      if (reloadError) {
        Sentry.captureException(reloadError, {
          tags: {
            component: 'CommentService',
            action: 'reloadComments',
            bookId,
            errorType: 'supabase_select',
          },
          extra: {
            supabaseError: reloadError,
            bookId,
          },
        });
        throw reloadError;
      }

      Sentry.addBreadcrumb({
        message: 'Comments reloaded after submission',
        category: 'comment',
        data: {
          bookId,
          totalComments: updatedComments?.length || 0,
        },
        level: 'info',
      });

      return updatedComments || [];
    } catch (error) {
      console.error('Error reloading comments:', error);
      throw error;
    }
  }
}

export const commentService = new CommentServiceImpl();
