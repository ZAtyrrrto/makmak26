'use client';
import { useRef } from 'react';
import Placeholder from './Placeholder';
const places = [
  { name: 'Hallstatt, Austria', rating: '4.9', file: 'destination-hallstatt.jpg', tone: 'green' },
  { name: 'Ha Long Bay, Vietnam', rating: '4.8', file: 'destination-ha-long-bay.jpg', tone: 'blue' },
  { name: 'Saint-Michel, France', rating: '4.9', file: 'destination-saint-michel.jpg', tone: 'sand' },
  { name: 'Palawan, Philippines', rating: '4.8', file: 'destination-palawan.jpg', tone: 'dark' },
];
export default function Destinations() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) => track.current?.scrollBy({ left: direction * 340, behavior: 'smooth' });
  return <section id='destinations' className='section'>
    <div className='section-head'><h2>Top Destinations</h2><div className='arrows'><button className='arrow' aria-label='Previous destinations' onClick={() => scroll(-1)}>←</button><button className='arrow' aria-label='Next destinations' onClick={() => scroll(1)}>→</button></div></div>
    <div className='track dest-track' ref={track}>{places.map((place) => <article className='dest-card' key={place.file}><Placeholder file={place.file} size='800 × 1100' tone={place.tone} /><div className='dest-info'><strong>{place.name}</strong><span>★ {place.rating} · Guided tour</span></div></article>)}</div>
  </section>;
}
