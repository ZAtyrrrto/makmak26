'use client';
import { useRef, useState } from 'react';
const reviews = [
  { text: 'Super helpful agents, found the perfect tour for us', name: 'Daniel Livek', initials: 'DL', location: 'Vancouver, Canada', tour: 'A 2-week tour' },
  { text: 'Professional team, great options, truly unforgettable experience.', name: 'Mark Samuel', initials: 'MS', location: 'Vienna, Austria', tour: 'A 1-month tour' },
  { text: 'Smooth booking, excellent service, highly recommend this agency.', name: 'John Fernan', initials: 'JF', location: 'Vancouver, Canada', tour: 'A 2-week tour' },
];
export default function Reviews() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const goTo = (index: number) => { const el = track.current; if (!el) return; const card = el.children[0] as HTMLElement; el.scrollTo({ left: index * (card.offsetWidth + 18), behavior: 'smooth' }); setActive(index); };
  const onScroll = () => { const el = track.current; if (!el) return; const card = el.children[0] as HTMLElement; if (card) setActive(Math.min(reviews.length - 1, Math.round(el.scrollLeft / (card.offsetWidth + 18)))); };
  return <section className='section'>
    <div className='section-head'><h2>What Our <em>Clients</em> Say</h2><div className='arrows'><button className='arrow dark' aria-label='Previous review' onClick={() => goTo(Math.max(0, active - 1))}>‹</button><button className='arrow dark' aria-label='Next review' onClick={() => goTo(Math.min(reviews.length - 1, active + 1))}>›</button></div></div>
    <div className='track review-track' ref={track} onScroll={onScroll}>{reviews.map((review) => <article className='review' key={review.name}><span className='initials'>{review.initials}</span><p>{review.text}</p><div className='person'><b>{review.name}</b><span>{review.location}</span><span>{review.tour}</span></div></article>)}</div>
    <div className='dots'>{reviews.map((review, index) => <button key={review.name} className={active === index ? 'dot active' : 'dot'} aria-label={'Show review ' + (index + 1)} onClick={() => goTo(index)} />)}</div>
  </section>;
}
