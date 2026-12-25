import type {Metadata} from 'next';import './globals.css';import {Header,Footer,CartDrawer} from '@/components/storefront';
export const metadata:Metadata={title:'EdgeLab — Trading culture. Everyday essentials.',description:'Premium trading lifestyle essentials, apparel, journals and accessories. Made in Sri Lanka.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/>{children}<Footer/><CartDrawer/></body></html>}
