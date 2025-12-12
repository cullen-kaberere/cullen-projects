import "./globals.css"

export const metadata = {
  title: "John Doe - Full-Stack Developer",
  description: "Portfolio of John Doe - Building beautiful digital experiences with modern web technologies",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
