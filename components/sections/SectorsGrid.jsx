const ornamentSrc =
  '/assets/decorative/69ebca1e3af43333ab8c211d_554ea152393b7e3383a166625588cc27_Group 4.svg';
const arrowSrc = '/assets/icons/69eb7c89340df3a0099c6e0e_arrow-theme.svg';

const sectorItems = [
  { title: 'الذهب والمعادن الثمينة',       href: '#sectors', image: '/assets/sectors/69ebc34a4dffa477504aa1f7_gold.png' },
  { title: 'الاستثمار العقاري',             href: '#sectors', image: '/assets/sectors/69ebc3024d7768d63032d84c_compounds.png' },
  { title: 'قطاع الضيافة',                  href: '#sectors', image: '/assets/sectors/69eb7ad06a31346f54562942_hotel-1.png' },
  { title: 'القطاع الصناعي',                href: '#sectors', image: '/assets/sectors/69eb5aa79b0a75595a720c2a_factory.png' },
  { title: 'حلول الأعمال والتحول الرقمي',  href: '#sectors', image: '/assets/sectors/69dd86f7fdbd04af53c93e9f_الاستشارات والتسويق وتطوير الأعمال (1).png' },
];

function SectorCard({ item }) {
  return (
    <div role="listitem" className="sector-card">
      <div className="sector-card-block">
        <a aria-label="رابط القطاع" href={item.href} className="sector-card-link" />

        <a href={item.href} className="sector-card-footer">
          <p className="sector-card-title">{item.title}</p>
          <div className="sector-btn-lines">
            <div className="sector-btn-line"><div className="sector-btn-line-fill" /></div>
            <div className="sector-btn-line is-bottom"><div className="sector-btn-line-fill" /></div>
          </div>
          <div className="sector-btn-inner">
            <img loading="lazy" src={arrowSrc} alt="" className="sector-btn-icon" />
            <span className="sector-btn-label">للمزيد</span>
          </div>
        </a>

        <div className="sector-card-overlay-1" />
        <div className="sector-card-overlay-2" />

        <div className="sector-card-image">
          <div className="sector-image-wrap">
            <img
              src={ornamentSrc}
              loading="lazy"
              alt=""
              className="sector-ornament"
              style={{ transform: 'rotate(180deg)' }}
            />
            <img
              loading="lazy"
              alt={item.title}
              src={item.image}
              className="sector-photo"
            />
          </div>
        </div>

        <div className="sector-card-line"><div className="sector-card-line-fill" /></div>
        <div className="sector-card-line is-bottom"><div className="sector-card-line-fill" /></div>
      </div>
    </div>
  );
}

export default function SectorsGrid() {
  return (
    <section id="results" className="sectors-section">
      <div className="">
        <div className="sectors-header">
          <p className="sectors-label">قطاعتنــــا</p>
          <h2 className="sectors-title">استثمـــارات متنوعــة…<br/> برؤيــة واعدة</h2>
        </div>
      </div>

      <div className="sectors-body">
        <div className="sectors-list-wrap">
          <div role="list" className="sectors-list">
            {sectorItems.map((item) => (
              <SectorCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
