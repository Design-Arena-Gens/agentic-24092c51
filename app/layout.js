export const metadata = {
  title: 'Letter Writer',
  description: 'Create professional letters easily',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
