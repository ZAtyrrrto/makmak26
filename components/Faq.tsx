'use client';
import { useState } from 'react';
const items = [
  ['Do you offer group discounts?', 'Yes. Tell us the group size and dates in the contact form, and we will prepare a group price.'],
  ['What’s included in the package?', 'The exact list depends on the tour. Accommodation, transfers, guiding and included activities are confirmed before booking.'],
  ['Can I customize my itinerary?', 'Yes. Routes, dates, hotels and activities can be adjusted to your pace and interests.'],
  ['What’s your cancellation policy?', 'Cancellation terms depend on the selected tour and are shown before payment.'],
  ['Do you have any current promotions?', 'Current offers change by season. Send us your destination and dates and we will check the best available price.'],
];
export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return <section id='faq' className='section'><h2 className='contact-title'>Common Questions</h2><div className='faq-list'>
    {items.map(([question, answer], index) => <div className='faq' key={question}><button aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}>{question}<span className='plus'>{open === index ? '−' : '+'}</span></button>{open === index && <p>{answer}</p>}</div>)}
  </div></section>;
}
