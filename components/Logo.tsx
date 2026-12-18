'use client';
import Image from 'next/image';
import { useState } from 'react';
export default function Logo({ className = '' }: { className?: string }) {
  const [failed, setFailed] = useState(false);
  return <a className={'logo logo-image ' + className} href='#home' aria-label='Travelina home'>
    <span>Travelina</span>{!failed ? <Image src='/images/logo.png' alt='' width={160} height={160} onError={() => setFailed(true)} /> : <sup>↗</sup>}
  </a>;
}
