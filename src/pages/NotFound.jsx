import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui';
import Lottie from '../components/Lottie';
import Head from '../components/Head';
const animationData = null; // Lottie loads /lottie/animation.json via fetch if needed


export default function NotFound() {
  const e = useNavigate();
  return <><Head title="Page Not Found | Hindustan Assistance" noIndex /><div className="min-h-screen flex flex-col items-center justify-center bg-white text-center px-4"><div className="w-72 h-60 md:w-96"><Lottie animationData={animationData} loop={!0} rendererSettings={{
        preserveAspectRatio: "xMidYMid slice"
      }} /></div><h1 className="text-4xl font-bold mt-6">Page Not Found</h1><p className="text-gray-500 mt-2 mb-10">The page you're looking for doesn't exist or has been moved.</p><Button onClick={() => e("/")} className="text-white bg-primary">Back to Home</Button></div></>;
}
