'use client'

import { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { 
  Card, 
  CardBody, 
  CardHeader, 
  Button, 
  Textarea, 
  Input, 
  Rating,
  Divider,
  Chip,
  Avatar
} from '@heroui/react'
import { Send, Star } from 'lucide-react'
import { supabase, type Comment, type CommentInsert } from '@/pkg/libraries/supabase'

interface BookCommentsProps {
  bookId: string
}

export const BookComments = ({ bookId }: BookCommentsProps) => {
  const t = useTranslations('book')
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  
  // Form state
  const [userName, setUserName] = useState('')
  const [userEmail, setUserEmail] = useState('')
  const [content, setContent] = useState('')
  const [rating, setRating] = useState(0)

  // Load comments
  useEffect(() => {
    loadComments()
  }, [bookId])

  const loadComments = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('comments')
        .select('*')
        .eq('book_id', bookId)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error loading comments:', error)
        return
      }

      setComments(data || [])
    } catch (error) {
      console.error('Error loading comments:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmitComment = async () => {
    if (!content.trim() || !userName.trim() || !userEmail.trim()) {
      alert('Please fill in all required fields')
      return
    }

    try {
      setSubmitting(true)
      
      const newComment: CommentInsert = {
        book_id: bookId,
        user_name: userName.trim(),
        user_email: userEmail.trim(),
        content: content.trim(),
        rating: rating > 0 ? rating : undefined
      }

      const { data, error } = await supabase
        .from('comments')
        .insert([newComment])
        .select()

      if (error) {
        console.error('Error submitting comment:', error)
        alert('Failed to submit comment. Please try again.')
        return
      }

      // Reset form
      setContent('')
      setRating(0)
      
      // Reload comments
      await loadComments()
      
      alert('Comment submitted successfully!')
    } catch (error) {
      console.error('Error submitting comment:', error)
      alert('Failed to submit comment. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <Card className="w-full">
        <CardBody className="p-6">
          <div className="text-center">Loading comments...</div>
        </CardBody>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card className="w-full">
        <CardHeader>
          <h3 className="text-xl font-bold">Leave a Comment</h3>
        </CardHeader>
        <CardBody className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Your Name"
              placeholder="Enter your name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              isRequired
            />
            <Input
              label="Your Email"
              placeholder="Enter your email"
              type="email"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              isRequired
            />
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Rating (Optional)</label>
            <Rating
              value={rating}
              onChange={setRating}
              size="lg"
              showStars
            />
          </div>
          
          <Textarea
            label="Your Comment"
            placeholder="Share your thoughts about this book..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            minRows={3}
            isRequired
          />
          
          <Button
            color="primary"
            startContent={<Send className="w-4 h-4" />}
            onPress={handleSubmitComment}
            isLoading={submitting}
            disabled={!content.trim() || !userName.trim() || !userEmail.trim()}
          >
            Submit Comment
          </Button>
        </CardBody>
      </Card>

      <div className="space-y-4">
        <h3 className="text-xl font-bold">
          Comments ({comments.length})
        </h3>
        
        {comments.length === 0 ? (
          <Card>
            <CardBody className="text-center py-8">
              <p className="text-default-500">No comments yet. Be the first to share your thoughts!</p>
            </CardBody>
          </Card>
        ) : (
          <div className="space-y-4">
            {comments.map((comment) => (
              <Card key={comment.id}>
                <CardBody className="p-4">
                  <div className="flex items-start gap-3">
                    <Avatar
                      name={comment.user_name}
                      size="sm"
                      className="flex-shrink-0"
                    />
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{comment.user_name}</span>
                        {comment.rating && (
                          <Chip
                            size="sm"
                            color="warning"
                            variant="flat"
                            startContent={<Star className="w-3 h-3" />}
                          >
                            {comment.rating}/5
                          </Chip>
                        )}
                        <span className="text-xs text-default-500">
                          {formatDate(comment.created_at)}
                        </span>
                      </div>
                      <p className="text-default-700">{comment.content}</p>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
