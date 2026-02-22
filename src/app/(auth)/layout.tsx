export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="w-full min-h-screen bg-gray-50 flex items-center justify-center px-4">
      {children}
    </div>
  )
}
