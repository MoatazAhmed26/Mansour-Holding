import { Fragment } from 'react';

const ornamentSrc =
  '/assets/decorative/69ebca1e3af43333ab8c211d_554ea152393b7e3383a166625588cc27_Group 4.svg';

const mainImageSrc =
  '/assets/growth/69eb52114a75d904d50605e1_2a09b7b7967d183d2b50e8bd7854fdf6_33 copy 1.jpeg';

const detailImageSrc =
  '/assets/growth/69e8882d54b878ecfe769a33_92218641bf939d91b55f1a456c4f3ccbd5262762.jpg';

const marqueeItems = ['ابتكار', 'ريادة', 'تطوير', 'استدامة'];

export default function GrowthSection() {
  return (
    <section className="growth-section">
      <div className="growth-grid">
        <div className="growth-image-col">
          <div className="growth-img-overlay" />
          <div className="growth-img-wrap">
            <img
              src={ornamentSrc}
              loading="lazy"
              alt=""
              className="growth-ornament"
            />
            <div className="growth-img-trigger">
              <div className="growth-img-parallax">
                <img
                  loading="lazy"
                  alt=""
                  src={mainImageSrc}
                  className="growth-photo"
                />
              </div>
            </div>
          </div>
          <div className="growth-marquee-col">
            <div className="growth-marquee-wrap">
              <div className="growth-marquee-track">
                {[...Array(3)].map((_, groupIndex) => (
                  <div key={groupIndex} className="growth-marquee-group">
                    {marqueeItems.map((item, itemIndex) => (
                      <Fragment key={`${groupIndex}-${item}`}>
                        <p className="growth-marquee-text">{item}</p>
                        {itemIndex < marqueeItems.length - 1 ? (
                          <div className="growth-marquee-dot" />
                        ) : null}
                      </Fragment>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="growth-content-col">
          <h2 className="growth-heading">النمو المستدام.. </h2>
          <div className="growth-detail-image">
            <div className="growth-img-overlay" />
            <div className="growth-img-wrap">
              <img
                src={ornamentSrc}
                loading="lazy"
                alt=""
                className="growth-ornament"
              />
              <div className="growth-img-trigger">
                <div className="growth-img-parallax">
                  <img
                    loading="lazy"
                    alt=""
                    src={detailImageSrc}
                    className="growth-photo"
                  />
                </div>
              </div>
            </div>
          </div>
          <p className="growth-body">
            نؤمن بأن النمو المستدام لا يتحقق بالصدفة، وإنما هو نتائج رؤية واضحة
            واستراتيجية مدروسة تُبنى على أسس متينة تجمع بين الخبرة العميقة،
            والحوكمة الرشيدة، والأبتكار المستمر.
          </p>
        </div>
      </div>
    </section>
  );
}
