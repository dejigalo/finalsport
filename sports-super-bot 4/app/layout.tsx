import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sports Super Bot',
  description: 'Daily picks, personalized parlays, and performance tracking',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
