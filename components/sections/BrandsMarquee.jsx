const logos = [
  { src: '/assets/brands/69eb404317ec4e966829387c_Asset 4.svg', className: 'brand-logo is-small', width: 80, height: 80 },
  { src: '/assets/brands/69eb4043f45398e943a8f445_Asset 5.svg', className: 'brand-logo', width: 80, height: 80 },
  { src: '/assets/brands/69eb4043421d40de1dfe4863_Asset 9.svg', className: 'brand-logo', width: 80, height: 80 },
  { src: '/assets/brands/69eb404347db7f8e130dde98_Asset 6.svg', className: 'brand-logo', width: 80, height: 80 },
  { src: '/assets/brands/69eb40438be0525f34ad7b55_Asset 11.svg', className: 'brand-logo is-small is-smaller', height: 40 },
  { src: '/assets/brands/69eb4043307983aebb87fd89_Asset 10.svg', className: 'brand-logo', width: 135, height: 60 },
  { src: '/assets/brands/69eb40433faa1320682621ac_Asset 15.svg', className: 'brand-logo', height: 50 },
  { src: '/assets/brands/69eb404304fcd8c149f74f8d_Asset 16.svg', className: 'brand-logo is-small is-smaller', width: 140, height: 70 },
  { src: '/assets/brands/69e88a78654dddbf59a55976_ac4c1a3a08674024334bfa866872e658_Asset 13.svg', className: 'brand-logo', width: 120, height: 70 },
  { src: '/assets/brands/69eb4043996f50929773dd88_Asset 12.svg', className: 'brand-logo is-small', width: 120, height: 60 },
  { src: '/assets/brands/69eb4043ae16c3ee7e65edcd_Asset 8.svg', className: 'brand-logo is-small', width: 120, height: 50 },
  { src: '/assets/brands/69eb4043005c31ff187f9b33_Asset 14.svg', className: 'brand-logo is-small is-smaller', width: 120, height: 85 },
  { src: '/assets/brands/69eb4043d7d6f30381ff8574_Asset 7.svg', className: 'brand-logo', width: 85, height: 85 },
];

function LogoRow({ copy }) {
  return (
    <div className="brands-row" aria-hidden={copy > 0 ? 'true' : undefined}>
      {logos.map((logo, index) => (
        <div className="brands-slide" key={`${copy}-${logo.src}`}>
          <img
            src={logo.src}
            loading="lazy"
            width={logo.width}
            height={logo.height}
            alt={copy === 0 ? `شركة تابعة ${index + 1}` : ''}
            className={logo.className}
          />
        </div>
      ))}
    </div>
  );
}

export default function BrandsMarquee() {
  return (
    <section id="brands" className="brands-section">
      <div className="brands-heading-wrap">
        <h2 className="brands-title">خطوات ثابتـــــة نحو المستقبل..</h2>
      </div>
      <div className="brands-marquee">
        <div className="brands-track">
          {[0, 1].map((copy) => (
            <LogoRow copy={copy} key={copy} />
          ))}
        </div>
      </div>
    </section>
  );
}
