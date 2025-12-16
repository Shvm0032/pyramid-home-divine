import './globals.css';
import { Montserrat } from 'next/font/google';
import Footer from '@/components/Footer'; // <-- Footer import karo
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Header from '@/components/Header';
import { ToastContainer } from 'react-toastify';

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata = {
  title: 'Pyramid Home Divine - Luxury Mountain Retreat',
  description:
    'Experience the perfect blend of luxury and spirituality at Pyramid Home Divine, a premium mountain retreat offering wellness, adventure, and cultural experiences.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={montserrat.className}>
        <Header/>
        <ToastContainer/>

        {children}
        <Footer /> 
      </body>
    </html>
  );
}
