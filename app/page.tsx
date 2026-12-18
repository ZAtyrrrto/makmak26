import Header from '../components/Header';
import Hero from '../components/Hero';
import Destinations from '../components/Destinations';
import Reviews from '../components/Reviews';
import Contact from '../components/Contact';
import Faq from '../components/Faq';
import Placeholder from '../components/Placeholder';
import BackToTop from '../components/BackToTop';
export default function Page() {
  return <><Header /><main className='wrap'><Hero /><Destinations />
    <section id='services' className='section'><h2 className='contact-title'>Why travels<br />choose Travelina</h2><div className='why-grid'>
      <article className='card map-card'><Placeholder file='world-map.png' size='1200 × 700' tone='map' /><h3>Local Expertise</h3><p>Choose us for unforgettable journeys, expert planning, and personalized travel experiences.</p></article>
      <div className='stack'>
        <article className='card mini'><h3>Certified Tour Guides</h3><p>Trust our certified travel agency; we meet all tourism industry standards.</p></article>
        <article className='card mini'><h3>Community &amp; Partnerships</h3> <p>Partnering with top companies, we offer diverse, reliable, and exclusive travel options.</p><div className='people'><span>A</span><span>B</span><span>C</span><span>D</span></div></article>
      </div>
      <div className='why-photo'><Placeholder file='why-trip.jpg' size='900 × 1200' tone='green' /><strong>See the moments<br />from the trip</strong><a className='why-arrow' href='#destinations' aria-label='Open destinations'>↗</a></div>
    </div></section>
    <Reviews /><Contact /><Faq /></main>
    <footer><div className='wrap footer-inner'>
      <div className='footer-top'><a className='logo' href='#home'>Travelina</a><p>Discover new horizons, every single trip</p></div>
      <div className='footer-grid'>
        <div><b>Product</b><a href='#destinations'>About us</a></div>
        <div><b>Company</b><a href='#services'>About us</a><a href='#faq'>Blog</a></div>
        <div><b>Contact</b><a href='#contact'>Wijnhaven 12, 3011 WK Rotterdam, Netherlands</a><a href='mailto:travelina@muxio.com'>travelina@muxio.com</a></div>
        <div className='socials' aria-label='Social links'><a href='#contact' aria-label='Instagram'>◎</a><a href='#contact' aria-label='YouTube'>▶</a><a href='#contact' aria-label='Facebook'>f</a><a href='#contact' aria-label='Telegram'>✈</a></div>
      </div><div className='copy'>All rights reserved 2026 © Travelina s.a</div>
    </div></footer><BackToTop /></>;
}
