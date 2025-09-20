import { Metadata } from 'next'
import SubmissionForm from '@/components/SubmissionForm'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: 'Contact Form - Submit Your Details',
  description: 'Get in touch with us by submitting your name and email address.',
}

export default function Home() {
  return (
    <>
      <Toaster position="top-right" />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Welcome to Our Platform
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We'd love to hear from you. Submit your details below and we'll get back to you as soon as possible.
            </p>
          </div>
          
          <SubmissionForm />
          
          <div className="text-center mt-12">
            <p className="text-sm text-gray-500">
              Your information is secure and will only be used to contact you.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}