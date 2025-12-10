
import { Geist, Geist_Mono } from "next/font/google";
import AdminNavbar from "../../components/admin/admin-nav";
import AdminSaidbar from "../../components/admin/admin-saidbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}){
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div  className="flex ">
            <div className="">  <AdminNavbar /></div>
            <div> <AdminSaidbar/> {children}</div>
        </div>
            
             
             
               
              
        
        
      </body>
    </html>
  );
}
