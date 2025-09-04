// app/layout.js
import './globals.css';

export const metadata = {
  title: 'Siddiq Brothers',
  description: 'Uniform store website',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Font Awesome */}
      
      </head>
      <body>
         {children}
      </body>
    </html>
  );
}
