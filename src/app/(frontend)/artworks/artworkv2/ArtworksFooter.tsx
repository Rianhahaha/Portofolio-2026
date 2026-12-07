import * as React from 'react';

export interface IAppProps {
}

export default function ArtworksFooter (props: IAppProps) {
  return (
    <footer className="w-screen absolute bottom-0  flex justify-between items-center bg-red-700">
        <p className='text-[20px]'>© 2026 Rian's Portfolio. All rights reserved. Designed by Rian.</p>
        <img src="/logo.svg" alt="" />
        
      
    </footer>
  );
}
