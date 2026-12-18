'use client';
import Image from 'next/image';
import { useState } from 'react';
import Placeholder from './Placeholder';
const tabs = ['Destination', 'Flight', 'Hotel'];
export default function Hero() {
  const [tab, setTab] = useState('Destination');
  const [pillFailed, setPillFailed] = useState(false);
  return <section id='home' className='hero'><div>
    <h1>Let’s<span className='pill' aria-hidden='true'>{!pillFailed && <Image src='/images/hero-pill.jpg' alt='' fill sizes='300px' onError={() => setPillFailed(true)} />}</span><br />Explore the<br />planet</h1>
    <p className='lead'>Explore the world and discover many new things with our amazing and unforgettable travel tours today.</p>
    <div className='tabs'>{tabs.map((item) => <button key={item} className={tab === item ? 'tab active' : 'tab'} onClick={() => setTab(item)}>{item}</button>)}</div>
    <form className='search' onSubmit={(event) => event.preventDefault()}>
      <div className='field'><label htmlFor='location'>Location</label><select id='location' defaultValue='Göteborg, Sweden'><option>Göteborg, Sweden</option><option>Hallstatt, Austria</option><option>Ha Long Bay, Vietnam</option><option>Palawan, Philippines</option></select></div>
      <div className='field'><label htmlFor='date'>Date</label><input id='date' type='date' defaultValue='2027-01-02' /></div>
      <div className='field'><label htmlFor='price-min'>Price</label><div className='price-range-field'><input id='price-min' type='number' min='0' step='100' defaultValue='5000' aria-label='Minimum price' placeholder='Min' /><span aria-hidden='true'>–</span><input id='price-max' type='number' min='0' step='100' defaultValue='8000' aria-label='Maximum price' placeholder='Max' /></div></div>
      <button className='btn' type='submit'>Search now</button>
    </form></div>
    <div className='collage'>
      <Placeholder file='hero-main.jpg' size='900 × 1100' className='hero-main' />
      <Placeholder file='hero-side.jpg' size='800 × 1200' className='hero-side' tone='green' />
      <Placeholder file='hero-bottom.jpg' size='900 × 650' className='hero-bottom' tone='sand' />
    </div></section>;
}
