import './globals.css'

export const metadata = {
  title: 'Clone Dashboard',
  description: 'Clone with sidebar and PDF export'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-gray-50">
        <div className="min-h-screen flex">
          {children}
        </div>
      </body>
    </html>
  )
}
