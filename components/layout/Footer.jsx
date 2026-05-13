const lineSrc = '/assets/decorative/69e945a567a63060b0ec150b_golden_line.png';
const arrowSrc = '/assets/icons/69eb7c89340df3a0099c6e0e_arrow-theme.svg';
const logoSrc = '/assets/logos/mansour-logo.svg';

const quickLinksRight = [
  { label: 'الرئيسية', href: '#' },
  { label: 'قطاعات الأعمال', href: '#results' },
  { label: 'الإدارة و الحوكمة', href: '#governance' },
  { label: 'المسؤولية الإجتماعية', href: '#responsibility' },
];

const quickLinksLeft = [
  { label: 'المركز الإعلامي', href: '#media' },
  { label: 'التوظيف', href: '#' },
  { label: 'من نحن', href: '#explore' },
  { label: 'تواصل معنا', href: '#contact' },
];

const policies = [
  { label: 'الشروط و الأحكام', href: '#' },
  { label: 'سياسة الخصوصية', href: '#' },
  { label: 'سياسة ملفات تعريف الارتباط', href: '#' },
];

function PhoneIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
      <path fill="rgb(255,255,255)" d="M224.2 89C216.3 70.1 195.7 60.1 176.1 65.4L170.6 66.9C106 84.5 50.8 147.1 66.9 223.3C104 398.3 241.7 536 416.7 573.1C493 589.3 555.5 534 573.1 469.4L574.6 463.9C580 444.2 569.9 423.6 551.1 415.8L453.8 375.3C437.3 368.4 418.2 373.2 406.8 387.1L368.2 434.3C297.9 399.4 241.3 341 208.8 269.3L253 233.3C266.9 222 271.6 202.9 264.8 186.3L224.2 89z" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
      <path fill="rgb(255,255,255)" d="M128 252.6C128 148.4 214 64 320 64C426 64 512 148.4 512 252.6C512 371.9 391.8 514.9 341.6 569.4C329.8 582.2 310.1 582.2 298.3 569.4C248.1 514.9 127.9 371.9 127.9 252.6zM320 320C355.3 320 384 291.3 384 256C384 220.7 355.3 192 320 192C284.7 192 256 220.7 256 256C256 291.3 284.7 320 320 320z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
      <path fill="rgb(255,255,255)" d="M125.4 128C91.5 128 64 155.5 64 189.4L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 192L575.9 192C575.9 191.1 576 190.3 576 189.4C576 155.5 548.5 128 514.6 128L125.4 128zM528 256.3L528 448C528 456.8 520.8 464 512 464L128 464C119.2 464 112 456.8 112 448L112 256.3L266.8 373.7C298.2 397.6 341.7 397.6 373.2 373.7L528 256.3zM112 189.4C112 182 118 176 125.4 176L514.6 176C522 176 528 182 528 189.4C528 193.6 526 197.6 522.7 200.1L344.2 335.5C329.9 346.3 310.1 346.3 295.8 335.5L117.3 200.1C114 197.6 112 193.6 112 189.4z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
      <path fill="rgb(255,255,255)" d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
      <path fill="#917955" d="M581.7 188.1C575.5 164.4 556.9 145.8 533.4 139.5C490.9 128 320.1 128 320.1 128C320.1 128 149.3 128 106.7 139.5C83.2 145.8 64.7 164.4 58.4 188.1C47 231 47 320.4 47 320.4C47 320.4 47 409.8 58.4 452.7C64.7 476.3 83.2 494.2 106.7 500.5C149.3 512 320.1 512 320.1 512C320.1 512 490.9 512 533.5 500.5C557 494.2 575.5 476.3 581.8 452.7C593.2 409.8 593.2 320.4 593.2 320.4C593.2 320.4 593.2 231 581.8 188.1zM264.2 401.6L264.2 239.2L406.9 320.4L264.2 401.6z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
      <path fill="#917955" d="M320.3 205C256.8 204.8 205.2 256.2 205 319.7C204.8 383.2 256.2 434.8 319.7 435C383.2 435.2 434.8 383.8 435 320.3C435.2 256.8 383.8 205.2 320.3 205zM319.7 245.4C360.9 245.2 394.4 278.5 394.6 319.7C394.8 360.9 361.5 394.4 320.3 394.6C279.1 394.8 245.6 361.5 245.4 320.3C245.2 279.1 278.5 245.6 319.7 245.4zM413.1 200.3C413.1 185.5 425.1 173.5 439.9 173.5C454.7 173.5 466.7 185.5 466.7 200.3C466.7 215.1 454.7 227.1 439.9 227.1C425.1 227.1 413.1 215.1 413.1 200.3zM542.8 227.5C541.1 191.6 532.9 159.8 506.6 133.6C480.4 107.4 448.6 99.2 412.7 97.4C375.7 95.3 264.8 95.3 227.8 97.4C192 99.1 160.2 107.3 133.9 133.5C107.6 159.7 99.5 191.5 97.7 227.4C95.6 264.4 95.6 375.3 97.7 412.3C99.4 448.2 107.6 480 133.9 506.2C160.2 532.4 191.9 540.6 227.8 542.4C264.8 544.5 375.7 544.5 412.7 542.4C448.6 540.7 480.4 532.5 506.6 506.2C532.8 480 541 448.2 542.8 412.3C544.9 375.3 544.9 264.5 542.8 227.5zM495 452C487.2 471.6 472.1 486.7 452.4 494.6C422.9 506.3 352.9 503.6 320.3 503.6C287.7 503.6 217.6 506.2 188.2 494.6C168.6 486.8 153.5 471.7 145.6 452C133.9 422.5 136.6 352.5 136.6 319.9C136.6 287.3 134 217.2 145.6 187.8C153.4 168.2 168.5 153.1 188.2 145.2C217.7 133.5 287.7 136.2 320.3 136.2C352.9 136.2 423 133.6 452.4 145.2C472 153 487.1 168.1 495 187.8C506.7 217.3 504 287.3 504 319.9C504 352.5 506.7 422.6 495 452z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
      <path fill="#917955" d="M453.2 112L523.8 112L369.6 288.2L551 528L409 528L297.7 382.6L170.5 528L99.8 528L264.7 339.5L90.8 112L236.4 112L336.9 244.9L453.2 112zM428.4 485.8L467.5 485.8L215.1 152L173.1 152L428.4 485.8z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
      <path fill="#917955" d="M196.3 512L103.4 512L103.4 212.9L196.3 212.9L196.3 512zM149.8 172.1C120.1 172.1 96 147.5 96 117.8C96 103.5 101.7 89.9 111.8 79.8C121.9 69.7 135.6 64 149.8 64C164 64 177.7 69.7 187.8 79.8C197.9 89.9 203.6 103.6 203.6 117.8C203.6 147.5 179.5 172.1 149.8 172.1zM543.9 512L451.2 512L451.2 366.4C451.2 331.7 450.5 287.2 402.9 287.2C354.6 287.2 347.2 324.9 347.2 363.9L347.2 512L254.4 512L254.4 212.9L343.5 212.9L343.5 253.7L344.8 253.7C357.2 230.2 387.5 205.4 432.7 205.4C526.7 205.4 544 267.3 544 347.7L544 512L543.9 512z" />
    </svg>
  );
}

function BackArrowIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
      <path fill="rgb(109,91,64)" d="M201.4 297.4C188.9 309.9 188.9 330.2 201.4 342.7L361.4 502.7C373.9 515.2 394.2 515.2 406.7 502.7C419.2 490.2 419.2 469.9 406.7 457.4L269.3 320L406.6 182.6C419.1 170.1 419.1 149.8 406.6 137.3C394.1 124.8 373.8 124.8 361.3 137.3L201.3 297.3z" />
    </svg>
  );
}

function GoldenLine({ full }) {
  return (
    <img
      loading="lazy"
      src={lineSrc}
      alt=""
      aria-hidden="true"
      className={full ? 'footer-line footer-line-full' : 'footer-line'}
    />
  );
}

function FooterLink({ link }) {
  return (
    <a href={link.href} className="footer-nav-link">
      <img loading="lazy" src={arrowSrc} alt="" aria-hidden="true" className="footer-nav-arrow" />
      <span className="footer-nav-label">{link.label}</span>
    </a>
  );
}

function ContactItem({ href, icon, title, children }) {
  const content = (
    <div className="footer-contact-item">
      <div className="footer-contact-icon-wrap">
        <div className="footer-contact-icon">{icon}</div>
      </div>
      <div className="footer-contact-text">
        <div className="footer-contact-title">{title}</div>
        {children}
      </div>
    </div>
  );

  return href ? (
    <a href={href} className="footer-contact-link">
      {content}
    </a>
  ) : (
    content
  );
}

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-container">

        {/* Brand col */}
        <div className="footer-brand-col">
          <div className="footer-brand-inner">
            <img loading="lazy" src={logoSrc} alt="منصور القابضة" className="footer-logo" />
            <p className="footer-tagline">
              منصور القابضة مجموعة سعودية رائدة تعمل في مجالات متعددة ملتزمة بتقديم حلول مبتكرة و مستدامة تسهم في بناء الوطن
            </p>
            <a href="#explore" className="footer-more-link">
              <div className="footer-more-btn">
                <span className="footer-more-label">تعرف على المزيد</span>
                <div className="footer-more-icon"><BackArrowIcon /></div>
              </div>
            </a>
          </div>
        </div>

        {/* Quick links col */}
        <div className="footer-links-col">
          <div className="footer-col-heading">الروابط السريعة</div>
          <GoldenLine />
          <div className="footer-links-grid">
            <div className="footer-links-group">
              {quickLinksRight.map((link) => (
                <FooterLink link={link} key={link.label} />
              ))}
            </div>
            <div className="footer-links-group">
              {quickLinksLeft.map((link) => (
                <FooterLink link={link} key={link.label} />
              ))}
            </div>
          </div>
        </div>

        {/* Contact col */}
        <div className="footer-contact-col">
          <div className="footer-col-heading">معلومات التواصل</div>
          <GoldenLine />
          <div className="footer-contact-list">
            <ContactItem href="tel:8001211111" icon={<PhoneIcon />} title="الرقم المجاني">
              <p className="footer-contact-value" dir="ltr">+966 8001211111</p>
            </ContactItem>

            <ContactItem href="https://maps.app.goo.gl/yJnfM7iKjpq4uMtm7" icon={<LocationIcon />} title="الموقع">
              <p className="footer-contact-value">برج منصور ، حي النهضة ، جدة<br />23333, المملكة العربية السعودية</p>
            </ContactItem>

            <ContactItem href="mailto:info@mansour-holding.com?subject=New%20Website%20Submission" icon={<EmailIcon />} title="البريد الإلكتروني">
              <p className="footer-contact-value">info@mansour-holding.com</p>
            </ContactItem>

            <ContactItem icon={<ClockIcon />} title="مواعيد العمل">
              <p className="footer-contact-value">09:00 صباحاً - 05:00 مساءً</p>
            </ContactItem>

            <div className="footer-social-wrap">
              <GoldenLine full />
              <div className="footer-social-row">
                <div className="footer-social-btn"><YoutubeIcon /></div>
                <div className="footer-social-btn"><InstagramIcon /></div>
                <a href="https://x.com/Mansour_Holding" className="footer-social-btn" aria-label="X">
                  <XIcon />
                </a>
                <a href="https://www.linkedin.com/company/mansourholding" className="footer-social-btn" aria-label="LinkedIn">
                  <LinkedInIcon />
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>

      <img loading="lazy" src={lineSrc} alt="" aria-hidden="true" className="footer-divider" />

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <div className="footer-copyright">© 2026 جميع الحقوق محفوظة لدى منصور القابضة</div>
          <div className="footer-policies">
            {policies.map((policy) => (
              <a href={policy.href} className="footer-policy-link" key={policy.label}>
                <span className="footer-copyright">{policy.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
