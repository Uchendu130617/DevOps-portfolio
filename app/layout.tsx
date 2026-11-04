import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Uchendu Kalu | Cloud & DevOps Engineer',
  description: 'Cloud and DevOps engineering portfolio showcasing AWS, Kubernetes, Docker, CI/CD, infrastructure automation and cloud deployments.',
  metadataBase: new URL('https://reukal.com'),
  openGraph: {
    title: 'Uchendu Kalu | Cloud & DevOps Engineer',
    description: 'Building secure and scalable cloud infrastructure through automation, CI/CD and modern DevOps practices.',
    url: 'https://reukal.com',
    siteName: 'Reukal',
    type: 'website'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
