export default function CompanyIntro() {
  return (
    <section id="explore" className="intro-section py-4">
      <div className="intro-container">
        <div className="intro-inner">
          <div className="intro-grid">

            <div className="intro-grid-col">
              <h2 className="intro-heading">منظومة استثمارية متكاملة</h2>
              <img
                src="/assets/decorative/69eb4d064c0146322a1a745f_Vector.svg"
                loading="lazy"
                alt=""
                className="intro-ornament"
              />
            </div>

            <div className="intro-grid-col">
              <p className="intro-body">
                تمثل &quot;منصور للإستثمار القابضة&quot; منظومة استثمارية متكاملة،
                تقود مجموعة من الشركات عبر قطاعات متعددة، برؤية مؤسسية تهدف إلى
                تحقيق النمو المستدام وتعزيز القيمة على المدى الطويل.
              </p>
              <a href="#analysis" className="intro-cta">
                <p className="intro-cta-label">تعرف علينــــا</p>
                <img
                  src="https://cdn.prod.website-files.com/69c55268a069bfae63019916/69cd1088594ef1c78a78546a_heroicons-solid_arrow-left.svg"
                  loading="lazy"
                  alt=""
                  className="intro-cta-icon"
                />
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
