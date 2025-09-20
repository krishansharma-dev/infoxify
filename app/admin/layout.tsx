import AdminHeader from '@/components/AdminHeader'
import { Toaster } from 'react-hot-toast'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Toaster position="top-right" />
      <div className="min-h-screen bg-gray-50">
        <AdminHeader />
        <main className="py-8">
          {children}
        </main>
      </div>
    </>
  )
}