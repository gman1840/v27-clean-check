import Nav from "../components/Nav";

export default function Page(){
  return (
    <main id="home">
      <Nav />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-10 relative">
          <h1 className="max-w-2xl text-5xl md:text-7xl font-black leading-[1.05] tracking-tight [font-variation-settings:'wght'_900]">
            Silent Disco<br/>Rentals in<br/>Orange County &<br/>North SD
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-700">
            Put on a headset and experience the magic of disco & connection.
          </p>
          <div className="mt-8 flex gap-6">
            <a href="#quote" className="px-6 py-3 rounded-xl bg-[#f27e4c] text-white font-semibold shadow-soft">
              Get a Free Quote
            </a>
            <a href="#packages" className="self-center text-[#c63a35] font-semibold">
              See Packages ↓
            </a>
          </div>
        </div>

        {/* hero art + shimmer */}
        <div className="hero-art-wrap" aria-hidden>
          <img src="/hero-art.png" alt="" className="hero-art-img" />
          <div className="ball-gloss" />
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black mb-8">Our Packages</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {title:'Pickup',desc:'Grab the kit in Dana Point and DIY.'},
              {title:'Delivery',desc:'We drop-off and pick-up. Easy.'},
              {title:'Helper',desc:'Delivery + live walkthrough; on-site assistance.'},
              {title:'Pro',desc:'All-inclusive: live DJ requests + emcee.'}
            ].map((p)=>(
              <div key={p.title} className="rounded-2xl bg-white/70 p-5 shadow-soft">
                <div className="text-2xl font-extrabold mb-2">{p.title}</div>
                <p className="text-slate-700">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT IS */}
      <section id="whatis" className="py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-4">What’s a Silent Disco?</h2>
            <p className="text-slate-700 mb-3">
              Guests wear wireless headphones and dance to music that’s broadcast on up to three channels.
              Each channel has a color—so you can see what your friends are vibing to—and every headset has its own volume control.
            </p>
            <p className="text-slate-700">
              It’s an instant crowd-pleaser for schools, churches, fundraisers, corporate events, weddings, birthdays, and neighborhood parties—
              all the fun without upsetting the neighbors.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-soft">
            <iframe className="w-full aspect-video" src="https://www.youtube.com/embed/7A68HHodW5o" title="What is a Silent Disco" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section id="events" className="py-16 bg-white/50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black mb-4">Perfect For</h2>
        </div>
        <div className="max-w-6xl mx-auto px-6">
          <ul className="grid md:grid-cols-3 gap-3 text-slate-700">
            {['School & Community Events','Church Events','Corporate Events','Charity & Fundraisers','Residential Dance Parties','Weddings, Birthdays & Special Events','Bar/Bat Mitzvahs'].map(x=>(
              <li key={x} className="rounded-xl bg-white/70 p-4 shadow-soft">{x}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* QUOTE + CONTACT */}
      <section id="quote" className="py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-start">
          <div className="rounded-2xl bg-white/70 p-6 shadow-soft">
            <h2 className="text-3xl font-extrabold mb-4">Request a Quote</h2>
            <form action="https://formspree.io/f/mgegvkgp" method="POST" className="grid gap-3">
              <input required name="name" placeholder="Name" className="px-4 py-3 rounded-xl border border-black/10" />
              <input required type="email" name="email" placeholder="Email" className="px-4 py-3 rounded-xl border border-black/10" />
              <input name="phone" placeholder="Phone" className="px-4 py-3 rounded-xl border border-black/10" />
              <input name="date" placeholder="Event Date" className="px-4 py-3 rounded-xl border border-black/10" />
              <textarea name="details" placeholder="Tell us about your event…" rows="4" className="px-4 py-3 rounded-xl border border-black/10"></textarea>
              <button className="mt-2 px-6 py-3 rounded-xl bg-[#f27e4c] text-white font-semibold shadow-soft">Send</button>
            </form>
          </div>
          <div id="contact" className="rounded-2xl bg-white/70 p-6 shadow-soft">
            <h2 className="text-3xl font-extrabold mb-2">Contact Us</h2>
            <p className="text-slate-700">Serving Orange County to North San Diego. Pickup in Dana Point, or ask about delivery.</p>
            <div className="mt-4 grid gap-2">
              <a href="mailto:hello@danapointdisco.com" className="text-[#c63a35] font-semibold">hello@danapointdisco.com</a>
              <span>(949) 000-0000</span>
            </div>
          </div>
        </div>
      </section>

      {/* SUNSET IMAGE */}
      <section className="py-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="rounded-3xl overflow-hidden shadow-soft">
            <img src="/sunset.jpg" alt="Retro sunset over waves" className="w-full h-auto block" />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-4">About Us</h2>
            <p className="text-slate-700">
              Hey there! I’m Garrett. I started Dana Point Disco because I love this community—
              it’s a place where connection is valued. My first silent disco was at Disneyland Grad Night at 17.
              I put on a headset and felt instant magic: in my own world, totally free, yet dancing with friends and strangers.
              That’s the magic I want to share here in Dana Point. I’m married to my wife Jenna, and we have two wonderful cats.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-soft bg-white/70">
            <img src="/vw-daisy.jpg" alt="Retro VW bus with daisies" className="w-full h-auto block"/>
          </div>
        </div>
      </section>

      <footer className="py-10 text-center text-sm text-slate-600">
        © {new Date().getFullYear()} Dana Point Disco
      </footer>
    </main>
  );
}
