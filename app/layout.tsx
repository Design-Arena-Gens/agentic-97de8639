export const metadata = {
  title: "Intellect Share Price",
  description: "Live share price and chart"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: 'Inter, system-ui, Arial, sans-serif',
          padding: 24,
          maxWidth: 960,
          margin: '0 auto',
          background: '#0b1220',
          color: '#e6edf3'
        }}
      >
        {children}
      </body>
    </html>
  );
}
