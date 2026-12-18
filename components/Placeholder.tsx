'use client';
import Image from 'next/image';
import { useState } from 'react';
type Props = { file: string; size: string; className?: string; tone?: string };
export default function Placeholder({ file, size, className = '', tone = 'blue' }: Props) {
  const [failed, setFailed] = useState(false);
  return <div className={'ph ph-' + tone + ' ' + (failed ? '' : 'has-image ') + className}>
    {!failed && <Image src={'/images/' + file} alt={file.replace(/\.[^.]+$/, '').replace(/-/g, ' ')} fill sizes='(max-width: 756px) 100vw, 50vw' onError={() => setFailed(true)} />}
    {failed && <><small>{file}</small><span>{size}</span></>}
  </div>;
}
