import { createBrowserRouter } from 'react-router-dom';
import Home from './page/page';
import RootLayout from './page/layout';
import AboutPage from './page/about/page';
import ContactPageComplete from './page/contact/page';
import BlogPage from './page/blog/page';
import BlogTopHousePage from './page/blog/top-house-and-commercial-painting-services/page';
import BlogAffordableAirconPage from './page/blog/affordable-air-conditioning-services/page';
import BlogHelloWorldPage from './page/blog/hello-world/page';
import HDBPaintingPage from './page/hdb-painting/page';
import CondoPaintingPage from './page/condo-painting/page';
import LimeWashPaintingPage from './page/lime-wash-painting/page';
import LandedPaintingPage from './page/landed-painting/page';
import ServicePage from './page/service/page';
import PrivacyPolicyPage from './page/privacy-policy/page';
 
export const router = createBrowserRouter([
    {
        path: '',
        element: <RootLayout />,
        children: [
            {
                path:'/',
                element: <Home />
            },
            {
                path:'/about',
                element: <AboutPage />
            },
            {
                path:'/contact',
                element: <ContactPageComplete />
            },
            {
                path:'/blog',
                element: <BlogPage />
            },
            {
                path: '/blog/top-house-and-commercial-painting-services',
                element: <BlogTopHousePage />
            },
            {
                path: '/blog/affordable-air-conditioning-services',
                element: <BlogAffordableAirconPage />
            },
            {
                path: '/blog/hello-world',
                element: <BlogHelloWorldPage />
            },
             
            {
                path: '/hdb-painting',
                element: <HDBPaintingPage />
            },
            {
                path: '/condo-painting',
                element: <CondoPaintingPage />
            },
            {
                path: '/lime-wash-painting',
                element: <LimeWashPaintingPage />
            },
            {
                path: '/landed-painting',
                element: <LandedPaintingPage />
            },
            {
                path: '/service',
                element: <ServicePage />
            },{
                path: "/privacy-policy",
                element: <PrivacyPolicyPage />
            }
        ]
    }
])