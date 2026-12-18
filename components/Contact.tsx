'use client';
import { useState } from 'react';
import Placeholder from './Placeholder';
export default function Contact() {
  const [sent, setSent] = useState(false);
  return <section id='contact' className='section'><h2 className='contact-title'>Contact Us</h2><div className='contact-grid'>
    <form className='form' onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
      <div className='field'><label htmlFor='name'>Name</label><input id='name' placeholder='Your full name' required /></div>
      <div className='field'><label htmlFor='email'>Email</label><input id='email' type='email' placeholder='you@example.com' required /></div>
      <div className='field'><label htmlFor='phone'>Phone number</label><input id='phone' type='tel' placeholder='+31 6 1234 5678' /></div>
      <div className='field'><label htmlFor='tour'>Select Your Tour</label><select id='tour'><option>Your tour</option><option>Hallstatt, Austria</option><option>Ha Long Bay, Vietnam</option><option>Saint-Michel, France</option><option>Palawan, Philippines</option></select></div>
      <div className='field'><label htmlFor='preferred-date'>Preferred Date</label><input id='preferred-date' type='date' /></div>
      <div className='field'><label htmlFor='adults'>Number of Travelers</label><div className='traveler-field'><label htmlFor='adults'><span>Adults</span><input id='adults' type='number' min='1' max='20' step='1' defaultValue='2' /></label><span className='traveler-divider' aria-hidden='true' /><label htmlFor='children'><span>Children</span><input id='children' type='number' min='0' max='20' step='1' defaultValue='0' /></label></div></div>
      <div className='field full'><label htmlFor='message'>Message / Special Requests</label><textarea id='message' rows={5} placeholder='Type your message or request' /></div>
      {sent && <p className='success'>Thank you. Your trip request has been received.</p>}
      <button className='black-btn' type='submit'>Reserve your trip →</button>
    </form>
    <div className='contact-photo'><Placeholder file='contact-mountains.jpg' size='900 × 1300' /><span className='excursion-label'>Your excursion</span></div>
  </div></section>;
}
