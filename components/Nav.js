export default function Nav(){
  const A = (p) => <a {...p} className={"hover:opacity-70 transition-colors " + (p.className||"")} />;
  return (
    <header className="sticky top-0 z-50 bg-cream/85 backdrop-blur border-b border-black/5">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="font-extrabold text-xl text-[#c93e32]">Dana Point Disco</div>
        <nav className="hidden md:flex gap-6 text-[15px]">
          <A href="#home">Home</A>
          <A href="#packages">Packages</A>
          <A href="#whatis">What’s a Silent Disco?</A>
          <A href="#events">Events</A>
          <A href="#quote">Request a Quote</A>
          <A href="#contact">Contact Us</A>
          <A href="#about">About Us</A>
        </nav>
      </div>
    </header>
  );
}
