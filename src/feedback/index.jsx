import React, { useState } from 'react'
import { db } from '@/service/firebaseConfig'
import { collection, addDoc } from 'firebase/firestore'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

function Feedback() {
  const [rating, setRating] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async () => {
    if (!rating || !feedback) {
      toast('Please give rating and feedback!')
      return
    }
    setLoading(true)
    await addDoc(collection(db, 'Feedbacks'), {
      rating,
      feedback,
      email,
      createdAt: new Date().toISOString()
    })
    setLoading(false)
    setSubmitted(true)
    toast('Feedback submitted! Thank you 🙏')
  }

  return (
    <div className='flex flex-col items-center px-5 mt-16'>
      <h2 className='font-bold text-3xl'>Share Your Feedback 💬</h2>
      <p className='text-gray-500 mt-2 text-center'>Help us improve your experience!</p>

      {submitted ? (
        <div className='mt-16 text-center'>
          <h2 className='text-5xl'>🎉</h2>
          <h2 className='font-bold text-2xl mt-4'>Thank You!</h2>
          <p className='text-gray-500 mt-2'>Your feedback means a lot to us.</p>
          <a href='/'><Button className='mt-6'>Go Home</Button></a>
        </div>
      ) : (
        <div className='mt-10 w-full max-w-md flex flex-col gap-6'>

          {/* Star Rating */}
          <div>
            <h2 className='font-medium text-lg mb-2'>Rate your experience</h2>
            <div className='flex gap-2'>
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => setRating(star)}
                  className={`text-4xl cursor-pointer transition-all ${rating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          {/* Feedback Text */}
          <div>
            <h2 className='font-medium text-lg mb-2'>Your Feedback</h2>
            <textarea
              rows={4}
              placeholder='Tell us what you think...'
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className='w-full border rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-800 dark:text-white dark:border-gray-600'
            />
          </div>

          {/* Email */}
          <div>
            <h2 className='font-medium text-lg mb-2'>Email (Optional)</h2>
            <input
              type='email'
              placeholder='your@email.com'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='w-full border rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue 400dark:bg-gray-800 dark:text-white dark:border-gray-600'
            />
          </div>

          <Button disabled={loading} onClick={handleSubmit}>
            {loading ? 'Submitting...' : 'Submit Feedback'}
          </Button>
        </div>
      )}
    </div>
  )
}

export default Feedback