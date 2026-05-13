'use client';

import { useState } from 'react';

const lineSrc = '/assets/decorative/69e945a567a63060b0ec150b_golden_line.png';
const arrowSrc = '/assets/icons/69eb7c89340df3a0099c6e0e_arrow-theme.svg';

const leaders = [
  {
    id: 'chairman',
    kicker: ['كلمة', 'رئيس مجلس الإدارة'],
    title: 'رئيس مجلس الإدارة',
    name: 'الشيخ منصور بن عبد الله بن غامية',
    role: 'رئيس مجلس الإدارة',
    image: '/assets/leadership/69ebfa27fa68d52134bf016e_الشيخ.png',
    message:
      'منذ انطلاقة رحلتنا، كان التزامنا واضحا: بناء كيان يقوم على الثقة، والعمل المتقن، وخدمة الوطن ومع توسّع أعمالنا وتعدد قطاعاتنا، كان التحول إلى شركة قابضة خطوة طبيعية لتعزيز الحوكمة، وتوحيد الرؤية، وضمان استدامة النمو عبر الأجيال.نؤمن بأن النجاح الحقيقي يُقاس بقدرتنا على بناء منظومة متوازنة تجمع بين الإرث والخبرة، وبين الإبتكار والمسؤولية.',
  },
  {
    id: 'ceo',
    kicker: ['كلمة', 'العضو المنتدب والرئيس التنفيذي'],
    title: 'العضو المنتدب والرئيس التنفيذي',
    name: 'سلطان بن منصور',
    role: 'العضو المنتدب والرئيس التنفيذي',
    image: '/assets/leadership/sultan_new_img.webp',
    message:
      'على مدى السنوات الماضية عملت مجموعة منصور للاستثمار القابضة على تعزيز حضورها في مختلف القطاعات، من خلال تبني استراتيجيات مرنة تواكب المتغيرات، وتدعم الإبتكار والتوسع المستدام ، نحرص على تطوير أعمالنا بشكل مستمر،مستندين إلى فهم عميق للأسواق، وملتزمين بتقديم أعلى مستويات الجودة في جميع خدماتنا ومنتجاتنا.',
  },
];

function GoldenLine() {
  return <img loading="lazy" src={lineSrc} alt="" aria-hidden="true" className="leader-line" />;
}

export default function LeadershipWords() {
  const [activeIndex, setActiveIndex] = useState(1);

  const move = (step) => {
    setActiveIndex((current) => (current + step + leaders.length) % leaders.length);
  };

  return (
    <section id="governance" className="leadership-section">
      <div className="leadership-container">
        <div className="leadership-slider">
          <div role="list" className="leadership-list">
            {leaders.map((leader, index) => (
              <div
                key={leader.id}
                role="listitem"
                className={`leadership-item${index === activeIndex ? ' is-active' : ''}`}
              >
                <div className="leader-content">
                  <div className="leader-kicker-wrap">
                    <div className="leader-kicker-row">
                      <div className="leader-kicker-lines">
                        {leader.kicker.map((line) => (
                          <h6 className="leader-kicker" key={line}>
                            {line}
                          </h6>
                        ))}
                      </div>
                      <GoldenLine />
                    </div>
                    <h5 className="leader-title">{leader.title}</h5>
                    <GoldenLine />
                  </div>

                  <p className="leader-message">{leader.message}</p>
                  <GoldenLine />
                </div>

                <div className="leader-photo-col">
                  <div className="leader-card">
                    <img loading="lazy" alt={leader.name} src={leader.image} className="leader-photo" />
                    <div className="leader-card-info">
                      <h6 className="leader-name">{leader.name}</h6>
                      <div className="leader-role">{leader.role}</div>
                      <GoldenLine />
                    </div>
                  </div>

                  <div className="leader-nav-btns">
                    <button
                      type="button"
                      className="leader-nav-btn is-next"
                      aria-label="الكلمة التالية"
                      onClick={() => move(1)}
                    >
                      <img loading="lazy" src={arrowSrc} alt="" aria-hidden="true" className="leader-nav-icon" />
                    </button>
                    <button
                      type="button"
                      className="leader-nav-btn"
                      aria-label="الكلمة السابقة"
                      onClick={() => move(-1)}
                    >
                      <img loading="lazy" src={arrowSrc} alt="" aria-hidden="true" className="leader-nav-icon is-flipped" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
