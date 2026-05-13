const heroArrow =
  '/assets/icons/69c55268a069bfae6301994c_arrow_forward_FILL0_wght400_GRAD0_opsz24.svg';

export default function HeroVideo() {
  return (
    <div className="home-hero">
      <div className="container">
        <div className="home-hero-layout">

          <div className="hero-headline-wrap">
            <h1 className="hero-title">
              <span>ريـــادة تـُـلـــهـــم</span>
              <span>لآفـــــــــــــاق جــديـــــــدة</span>
            </h1>
          </div>

          <a href="#explore" className="hero-cta">
            <div className="hero-cta-inner">
              <p className="hero-cta-label">اكتشــــف المزيـد</p>
              <img
                src={heroArrow}
                loading="lazy"
                alt=""
                aria-hidden="true"
                className="hero-cta-icon"
              />
            </div>
            <div className="hero-cta-line"><div className="hero-cta-line-fill" /></div>
            <div className="hero-cta-line is-bottom"><div className="hero-cta-line-fill" /></div>
          </a>

        </div>
      </div>

      <div className="home-hero-overlay-1" />
      <div className="home-hero-overlay-2" />

      <div className="home-hero-background">
        <div className="hero-video-wrap">
          <div className="hero-video-bg">
            <video autoPlay muted loop playsInline data-object-fit="cover">
              <source src="/assets/video/home-hero.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="hero-overlay-tint" />
        </div>
      </div>
    </div>
  );
}
