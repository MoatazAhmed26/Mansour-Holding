'use client';

import { useCountUp } from '@/hooks/useCountUp';

const statsItems = [
  {
    value: 50,
    suffix: '+',
    title: 'عــــام من الخبرة',
    description: 'خبرة ممتدة في تقديم حلول استثمارية موثوقة تحقق نموًا مستدامًا على المدى الطويل',
  },
  {
    value: 1.9,
    suffix: 'B',
    title: 'حجـــم الأستثمارات',
    description: 'إدارة استثمارات متنوعة عبر قطاعات متعددة بما يعكس ثقة عملائنا واستقرار أدائنا',
    middle: true,
  },
  {
    value: 93.8,
    suffix: '%',
    title: 'معــدل النمو',
    description: 'نحقق معدلات نمو قوية مدفوعة باستراتيجيات مدروسة ورؤية طويلة الأمد',
  },
];

const ornamentSrc = '/assets/decorative/69eb563a802675c8cb373748_Vector_white.svg';
const firstImageSrc = '/assets/growth/69e8888b129cfe31ddda7568_863e0c53ffe678694a2ff9ca60b34c017e79435d.jpg';
const secondImageSrc = '/assets/growth/69e888a557f147719a6e8b4d_9e9a154d667d97de3d3e64df2a9a35f7ae2e3935 (1).jpg';
const patternImageSrc = '/assets/decorative/69d746fa48d4ea189f23b770_Property 1=Default.png';

function StatNumber({ value, suffix }) {
  const { ref, displayValue } = useCountUp(value, 3000);
  return (
    <p ref={ref} data-count={value} className="stat-number">
      {displayValue}{suffix}
    </p>
  );
}

function StatPanel({ item }) {
  return (
    <div className={`stat-panel${item.middle ? ' is-middle' : ''}`}>
      <div className="stat-panel-body">
        <StatNumber value={item.value} suffix={item.suffix} />
        <p className="stat-panel-title">{item.title}</p>
        <div className="stat-panel-ornament">
          <img src={ornamentSrc} loading="lazy" alt="" className="stat-ornament-img" />
        </div>
        <p className="stat-panel-desc">{item.description}</p>
      </div>
    </div>
  );
}

export default function StatsBar() {
  return (
    <section id="analysis" className="stats-section">
      <div className="stats-panels">
        {statsItems.map((item) => (
          <StatPanel key={item.title} item={item} />
        ))}

        <div className="stats-bg">
          <div className="stats-bg-overlay" />
          <div className="stats-bg-slider">
            <div className="stats-bg-sticky">
              <div className="stats-bg-size">
                <div className="stats-bg-tracks">
                  <div className="stats-bg-inner">
                    <div className="stats-bg-container">
                      <div className="stats-img-block is-first">
                        <img
                          loading="eager"
                          src={firstImageSrc}
                          alt=""
                          className="stats-img"
                        />
                      </div>
                      <div className="stats-img-block is-second">
                        <img
                          loading="eager"
                          src={secondImageSrc}
                          alt=""
                          className="stats-img"
                        />
                      </div>
                      <img alt="" src={patternImageSrc} className="stats-img is-pattern" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
