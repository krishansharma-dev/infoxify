import { Metadata } from 'next'
import SubmissionsTable from '@/components/SubmissionsTable'

export const metadata: Metadata = {
  title: 'Admin Dashboard - Submissions',
  description: 'View and manage form submissions.',
}

export default function Dashboard() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">
          Manage and view all form submissions from users.
        </p>
      </div>
      
      <SubmissionsTable />
    </div>
  )
}