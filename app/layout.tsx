import type {Metadata} from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import './globals.css'; 

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: 'WINGSIR-ABROAD LLP | Premium Overseas Education',
  description: 'Find Every Solution, From Applications to Accommodations. Study in USA, Canada, UK, Australia, and Europe.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const desc = Object.getOwnPropertyDescriptor(window, 'fetch');
                if (desc && !desc.writable) {
                  Object.defineProperty(window, 'fetch', { writable: true, configurable: true, value: desc.value || desc.get?.() });
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-slate-50 dark:bg-[#060B19] text-slate-900 dark:text-slate-50 selection:bg-brand-gold selection:text-brand-navy min-h-screen border-brand-blue">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
