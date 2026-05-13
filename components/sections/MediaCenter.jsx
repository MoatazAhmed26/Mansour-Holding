'use client';

import { useEffect, useRef, useState } from 'react';

const ornamentSrc = '/assets/decorative/69ebca1e3af43333ab8c211d_554ea152393b7e3383a166625588cc27_Group 4.svg';
const arrowSrc = '/assets/icons/69eb7c89340df3a0099c6e0e_arrow-theme.svg';

const featuredArticles = [
  {
    title: 'بريق الذهب في العصر الرقمي',
    excerpt: 'كيف تقود "منصور للذهب" التحول في السوق السعودي.....',
    image: '/assets/articles/69df7950b547ac9ba2be91ef_Screenshot 2026-04-15 134042.png',
    href: '#',
  },
  {
    title: 'ذهب كابيتال تطلق مشروعًا سكنياً جديداً',
    excerpt: 'نعلن عن توسّع جديد ضمن مسيرتنا العمرانية، حيث أطلقت ذهب كابيتال...',
    image: '/assets/articles/69c55268a069bfae63019b0f_viktor-forgacs-md1SZCindxE-unsplash.jpg',
    href: '#',
  },
];

const newsCards = [
  {
    title: 'مرحلة جديدة ترسّخ رؤية ذهب كابيتال للنمو والتطوير في جدة',
    date: 'May 4, 2026',
    image: '/assets/articles/69cc662d3ec2440c5bda5c8e_GARDENIA 2 NIGHT edit0.jpg',
    href: '#',
  },
  {
    title: 'مشروع جديد يرسّخ ريادة ذهب كابيتال',
    date: 'May 4, 2026',
    image: 'https://cdn.prod.website-files.com/69c55268a069bfae63019917/69cc6960542aec3858eb6c46_images.jpg',
    href: '#',
  },
  {
    title: 'ذهب كابيتال تطلق مشروعًا سكنياً جديداً',
    date: 'May 4, 2026',
    image: '/assets/articles/69c55268a069bfae63019b0f_viktor-forgacs-md1SZCindxE-unsplash.jpg',
    href: '#',
  },
  {
    title: 'ذهب كابيتال تكشف عن تطوير متكامل يمتد على مساحة ..',
    date: 'May 4, 2026',
    image: '/assets/articles/69cc69d7a296e813b1a99d8e_624d5313c323e-2022-04-06-3-2.jpg',
    href: '#',
  },
  {
    title: 'بريق الذهب في العصر الرقمي',
    date: 'May 4, 2026',
    image: '/assets/articles/69df7950b547ac9ba2be91ef_Screenshot 2026-04-15 134042.png',
    href: '#',
  },
  {
    title: 'ذهب كابيتال تعزّز حضورها العمراني بإطلاق',
    date: 'May 4, 2026',
    image: '/assets/articles/69cc68525395c49e915160e5_CAM AU 3 NIGHT.jpg',
    href: '#',
  },
];

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function ArticleLines() {
  return (
    <div className="media-btn-lines">
      <div className="media-btn-line">
        <div className="media-btn-line-fill" />
      </div>
      <div className="media-btn-line is-bottom">
        <div className="media-btn-line-fill" />
      </div>
    </div>
  );
}

function ReadMoreButton({ href, className = 'media-read-btn' }) {
  return (
    <a href={href} className={className}>
      <ArticleLines />
      <div className="media-read-inner">
        <div className="media-read-text-wrap">
          <div className="media-read-label">اقرأ المزيد</div>
        </div>
        <img src={arrowSrc} loading="lazy" alt="" aria-hidden="true" className="media-read-icon" />
      </div>
    </a>
  );
}

function FeaturedArticle({ article }) {
  return (
    <div role="listitem" className="featured-article-item">
      <div className="featured-article-layout">
        <div className="featured-article-content">
          <a aria-label={article.title} href={article.href} className="featured-article-title-link">
            <h4 className="featured-article-title">{article.title}</h4>
          </a>
        </div>

        <div className="featured-article-desc">
          <div className="featured-article-excerpt-wrap">
            <p className="featured-article-excerpt">{article.excerpt}</p>
          </div>
          <div className="featured-article-btn-wrap">
            <ReadMoreButton href={article.href} />
          </div>
        </div>
      </div>

      <div className="featured-article-image">
        <div className="featured-article-img-wrap">
          <img src={ornamentSrc} loading="lazy" alt="" aria-hidden="true" className="featured-article-ornament" />
          <div className="featured-article-img-overlay" />
          <div className="featured-article-img-trigger">
            <div className="featured-article-img-parallax">
              <img loading="lazy" alt="" src={article.image} className="featured-article-photo" />
            </div>
          </div>
        </div>
        <div className="featured-article-gradient" />
      </div>
    </div>
  );
}

function NewsCard({ article, setCardRef }) {
  return (
    <div ref={setCardRef} role="group" className="news-card-item">
      <a href={article.href} className="news-card-link">
        <div className="news-card-wrap">
          <div className="news-card-image" style={{ backgroundImage: `url("${article.image}")` }} />
          <div className="news-card-content">
            <div className="news-card-date-wrap">
              <div className="news-card-date">{article.date}</div>
            </div>
            <h3 className="news-card-title">{article.title}</h3>
            <div className="news-card-footer">
              <div className="news-card-more-wrap">
                <div className="news-card-more-label">اقرأ المزيد</div>
              </div>
              <img src={arrowSrc} loading="lazy" alt="" aria-hidden="true" className="news-card-arrow" />
            </div>
          </div>
        </div>
      </a>
    </div>
  );
}

function NewsSlider() {
  const listRef = useRef(null);
  const cardRefs = useRef([]);
  const scrollbarDragRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(3);
  const [stepWidth, setStepWidth] = useState(1);

  useEffect(() => {
    const list = listRef.current;

    if (!list) return undefined;

    const measure = () => {
      const firstCard = cardRefs.current[0];

      if (!firstCard) return;

      const listStyles = window.getComputedStyle(list);
      const gap = parseFloat(listStyles.columnGap || listStyles.gap || '0') || 0;
      const nextStepWidth = firstCard.offsetWidth + gap;
      const visibleCards = Math.max(1, Math.floor((list.clientWidth + gap) / nextStepWidth));
      const nextMax = Math.max(0, newsCards.length - visibleCards);

      setStepWidth(nextStepWidth);
      setMaxIndex(nextMax);
      setActiveIndex((current) => clamp(current, 0, nextMax));
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(list);

    return () => resizeObserver.disconnect();
  }, []);

  const goToSlide = (index) => {
    const boundedIndex = clamp(index, 0, maxIndex);
    const list = listRef.current;

    if (!list) return;

    setActiveIndex(boundedIndex);
    list.scrollTo({ left: -boundedIndex * stepWidth, behavior: 'smooth' });
  };

  const updateActiveFromScroll = () => {
    const list = listRef.current;

    if (!list) return;

    const currentScroll = Math.abs(list.scrollLeft);
    const closestIndex = clamp(Math.round(currentScroll / stepWidth), 0, maxIndex);

    setActiveIndex(closestIndex);
  };

  const getScrollbarIndex = (clientX, element) => {
    const bounds = element.getBoundingClientRect();
    const progressFromRight = clamp((bounds.right - clientX) / bounds.width, 0, 1);

    return Math.round(progressFromRight * maxIndex);
  };

  const moveFromScrollbar = (event) => {
    goToSlide(getScrollbarIndex(event.clientX, event.currentTarget));
  };

  const startScrollbarDrag = (event) => {
    event.preventDefault();
    scrollbarDragRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    moveFromScrollbar(event);
  };

  const moveScrollbarDrag = (event) => {
    if (!scrollbarDragRef.current) return;

    moveFromScrollbar(event);
  };

  const stopScrollbarDrag = (event) => {
    if (!scrollbarDragRef.current) return;

    scrollbarDragRef.current = false;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleScrollbarKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToSlide(activeIndex - 1);
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToSlide(activeIndex + 1);
    }
  };

  const bulletCount = maxIndex + 1;
  const handleWidth = 100 / bulletCount;
  const handleRight = maxIndex > 0 ? (activeIndex / maxIndex) * (100 - handleWidth) : 0;

  return (
    <div className="news-slider">
      <div className="news-slider-viewport">
        <div
          ref={listRef}
          role="list"
          className="news-slider-list"
          onScroll={updateActiveFromScroll}
        >
          {newsCards.map((article, index) => (
            <NewsCard
              article={article}
              key={article.title}
              setCardRef={(element) => {
                cardRefs.current[index] = element;
              }}
            />
          ))}
        </div>
      </div>

      <div className="news-slider-controls">
        <div className="news-slider-bullets">
          {Array.from({ length: bulletCount }, (_, index) => (
            <button
              key={index}
              className={`news-slider-bullet${index === activeIndex ? ' is-active' : ''}`}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
        <button
          className="news-slider-track"
          type="button"
          aria-label="تحريك الأخبار"
          onPointerDown={startScrollbarDrag}
          onPointerMove={moveScrollbarDrag}
          onPointerUp={stopScrollbarDrag}
          onPointerCancel={stopScrollbarDrag}
          onKeyDown={handleScrollbarKeyDown}
        >
          <div
            className="news-slider-handle"
            style={{
              width: `${handleWidth}%`,
              right: `${handleRight}%`,
            }}
          />
        </button>
      </div>
    </div>
  );
}

export default function MediaCenter() {
  return (
    <section id="media" className="media-section">
      <div className="media-container">
        <div className="media-inner">
          <div className="media-content-wrap">
            <h3 className="media-heading">المركز الإعلامي</h3>

            <div className="featured-articles-list-wrap">
              <div role="list" className="featured-articles-list">
                {featuredArticles.map((article) => (
                  <FeaturedArticle article={article} key={article.title} />
                ))}
              </div>
            </div>

            <div className="news-intro-wrap">
              <div className="news-intro-block">
                <h2 className="news-intro-title">بريق الذهب في العصر الرقمي</h2>
                <p className="news-intro-body">نستعرض أحدث الأخبار و الأنجازات التي تعكس رؤيتنا و تجسد أثرنا في المجتمع</p>
              </div>
            </div>

            <div className="news-slider-wrap">
              <NewsSlider />
            </div>

            <div className="media-all-btn-wrap">
              <a href="#" className="media-all-btn">
                <div>عرض جميع الأخبار</div>
                <img loading="lazy" src={arrowSrc} alt="" aria-hidden="true" className="media-all-btn-icon" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
