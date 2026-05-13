'use client';

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

const YEAR_WIDTH = 120;
const COPIES = 3;

const timelineItems = [
  {
    year: '1981',
    label: 'البداية من عالم الذهب والمجوهرات',
    body: 'خطت منصور خطواتها الأولى في قطاع الذهب،و انطلقت الرحلة من متجر صغير في مدينة خميس مشيط شكل بداية النمو والتحول نحو كيان تجاري واعد.',
    image: 'https://cdn.prod.website-files.com/69c55268a069bfae63019916/69f65826180c2e2cde9eb869_1981.jpg',
  },
  {
    year: '1988',
    label: 'التوسع في المنطقة الشمالية',
    body: 'خطوة توسعية مهمة عززت انتشار المجموعة خارج نطاق المنطقة الجنوبية',
    image: 'https://cdn.prod.website-files.com/69c55268a069bfae63019916/69f65826544f1e04939e362e_1988.jpg',
  },
  {
    year: '1990',
    label: 'التوسع في المنطقة الغربية',
    body: 'في مكة المكرمة والمدينة المنورة، مما عزز من حضور المجموعة وانتشارها داخل المملكة',
    image: 'https://cdn.prod.website-files.com/69c55268a069bfae63019916/69f658264cdb13c57cad0033_1990.jpg',
  },
  {
    year: '1992',
    label: 'التوسع في كافة انحاء المملكة',
    body: 'استمرار النمو والتوسع الجغرافي للمجموعة',
    image: 'https://cdn.prod.website-files.com/69c55268a069bfae63019916/69f6582644fef0c52e53f841_1992.jpg',
  },
  {
    year: '2000',
    label: 'الاستثمار في قطاع صناعة الذهب',
    body: 'تأسيس مصنع لإنتاج المشغولات الذهبية، مما رفع من القدرة الإنتاجية للمجموعة.',
    image: 'https://cdn.prod.website-files.com/69c55268a069bfae63019916/69f6582525c65cca042d62d8_2000.jpg',
  },
  {
    year: '2003',
    label: 'الاستثمار في قطاع الضيافة',
    body: 'تأسيس فندق الذهبي في جدة ضمن توجه المجموعة نحو تنويع الأنشطة والاستثمار في القطاع الفندقي.',
    image: 'https://cdn.prod.website-files.com/69c55268a069bfae63019916/69f65826d29f9a47a4c52850_2003.jpg',
  },
  {
    year: '2004',
    label: 'الاستثمار في  قطاع الإنشاءات',
    body: 'عبر تأسيس شركة إسكان الدولية، كخطوة للتوسع في قطاعات جديدة وتنويع مصادر الدخل.',
    image: 'https://cdn.prod.website-files.com/69c55268a069bfae63019916/69f658265913d16a69a04ab9_2004.jpg',
  },
  {
    year: '2010',
    label: 'التوسع في منطقة الخليج العربي',
    body: 'بدء الانتشار الخارجي والتوسع خارج المملكة لتعزيز حضور المجموعة.',
    image: 'https://cdn.prod.website-files.com/69c55268a069bfae63019916/69f6582545e4d85f8f59f5d4_2010.jpg',
  },
  {
    year: '2018',
    label: 'التوسع في قطاع صناعة الذهب ',
    body: 'افتتاح مصنع الجودة الوطنية للمعادن الثمينة خطوة استراتيجية لتعزيز القدرة الإنتاجية في قطاع التصنيع المحلي.',
    image: 'https://cdn.prod.website-files.com/69c55268a069bfae63019916/69f658262b8fcc3f49151392_2018.jpg',
  },
  {
    year: '2019',
    label: 'إطلاق علامة غامية',
    body: 'كمتجر إلكتروني للذهب والمجوهرات ودخول عالم التجارة الرقمية وتوسيع قنوات البيع.',
    image: 'https://cdn.prod.website-files.com/69c55268a069bfae63019916/69f65826acb5c918e995fb7b_2019_ghamieh.jpg',
  },
  {
    year: '2020',
    label: 'التوسع في أعمال التطوير العقاري داخل المملكة.',
    body: 'إطلاق شركة الأوتاد للتطوير والاستثمار العقاري.',
    image: 'https://cdn.prod.website-files.com/69c55268a069bfae63019916/69f658262ce8a5cd5206d989_2020.jpg',
  },
  {
    year: '2021',
    label: 'التحول إلى شركة قابضة استعدادًا لمرحلة نمو مستقبلية',
    body: 'خطوة استراتيجية لتنظيم أعمال المجموعة والدخول في مرحلة توسع أكبر.',
    image: 'https://cdn.prod.website-files.com/69c55268a069bfae63019916/69f6582360eea17234886059_2021.jpg',
  },
  {
    year: '2022',
    label: 'التوسع في قطاع الضيافة ',
    body: 'الاستحواذ على فندق قصر الحمراء ضمن استراتيجية التوسع في قطاع الضيافة.',
    image: 'https://cdn.prod.website-files.com/69c55268a069bfae63019916/69f658248cb80af9ff1e8d0c_2022.jpg',
  },
  {
    year: '2023',
    label: 'الاستثمار في قطاع الصناعات الطبية',
    body: 'تأسيس شركة التكنولوجيا المتقدمة للصناعات الطبية دخول قطاع الصناعات الطبية كمسار استثماري جديد.',
    image: 'https://cdn.prod.website-files.com/69c55268a069bfae63019916/69f65825e6bf01aebaad3748_2023.jpg',
  },
  {
    year: '2025',
    label: 'تأسيس شركة تكامل',
    body: 'إطلاق شركة متخصصة في حلول الأعمال والتحول الرقمي وإدارة المشاريع، لدعم تكامل خدمات المجموعة وتوسيع نطاقها',
    image: 'https://cdn.prod.website-files.com/69c55268a069bfae63019916/69f6582589cc2fd7cddaa1fc_2025.jpg',
  },
];

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export default function Timeline() {
  const total = timelineItems.length;
  const [current, setCurrent] = useState(0);
  const [pos, setPos] = useState(total);
  const [clipWidth, setClipWidth] = useState(0);
  const [animated, setAnimated] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  const clipRef = useRef(null);
  const posRef = useRef(total);
  const animatingRef = useRef(false);
  const timerRef = useRef(null);
  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    offset: 0,
  });

  const rulerTicks = useMemo(
    () =>
      Array.from({ length: 121 }, (_, index) => {
        const x = (3221 / 120) * index;
        const isMajor = index % 12 === 0;
        const isMedium = index % 6 === 0;
        const y1 = isMajor ? 0 : isMedium ? 32 : 58;

        return (
          <line
            key={index}
            x1={x}
            x2={x}
            y1={y1}
            y2="118"
            stroke="#c4ac88"
            strokeWidth={isMajor ? 7.5 : isMedium ? 5.5 : 3.8}
            opacity="0.5"
          />
        );
      }),
    [],
  );

  const yearCopies = useMemo(
    () =>
      Array.from({ length: COPIES }, (_, copy) =>
        timelineItems.map((item, index) => ({
          ...item,
          copy,
          index,
          position: copy * total + index,
        })),
      ).flat(),
    [total],
  );

  const calcTranslate = useCallback(
    (nextPos) => clipWidth / 2 - nextPos * YEAR_WIDTH - YEAR_WIDTH / 2,
    [clipWidth],
  );

  const goToPos = useCallback(
    (targetPos) => {
      if (animatingRef.current || !clipWidth) return;

      const boundedPos = clamp(targetPos, 0, COPIES * total - 1);
      const logicalIndex = ((boundedPos % total) + total) % total;

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      animatingRef.current = true;
      setDragOffset(0);
      setAnimated(true);
      setCurrent(logicalIndex);
      setPos(boundedPos);

      timerRef.current = setTimeout(() => {
        const middlePos = total + logicalIndex;
        posRef.current = middlePos;
        setAnimated(false);
        setPos(middlePos);
        animatingRef.current = false;
      }, 600);
    },
    [clipWidth, total],
  );

  useLayoutEffect(() => {
    const updateWidth = () => {
      if (clipRef.current) {
        setClipWidth(clipRef.current.offsetWidth);
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);

    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  useEffect(() => {
    posRef.current = pos;
  }, [pos]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        goToPos(posRef.current + 1);
      }

      if (event.key === 'ArrowRight') {
        goToPos(posRef.current - 1);
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => document.removeEventListener('keydown', onKeyDown);
  }, [goToPos]);

  const startDrag = (event) => {
    if (animatingRef.current || !clipWidth) return;

    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      offset: 0,
    };
    setAnimated(false);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event) => {
    const drag = dragRef.current;

    if (!drag.active || drag.pointerId !== event.pointerId) return;

    const offset = event.clientX - drag.startX;
    dragRef.current.offset = offset;
    setDragOffset(offset);
  };

  const endDrag = (event) => {
    const drag = dragRef.current;

    if (!drag.active || drag.pointerId !== event.pointerId) return;

    const offset = drag.offset;
    dragRef.current.active = false;
    setDragOffset(0);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (Math.abs(offset) < 8) return;

    const steps = Math.round(offset / YEAR_WIDTH);
    goToPos(posRef.current - steps);
  };

  const trackStyle = {
    transition: animated ? 'transform 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'none',
    transform: `translateX(${calcTranslate(pos) + dragOffset}px)`,
  };

  return (
    <section id="timeline" className="timeline-section">
      <div className="timeline-header">
        <h2 className="timeline-title">نمو وصعود منصور القابضة عبر السنين:</h2>
      </div>

      <div
        className="timeline-ruler"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <svg viewBox="0 0 3221 240" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <g>{rulerTicks}</g>
        </svg>
        <div className="timeline-dot">
          <div className="timeline-dot-circle" />
          <div className="timeline-dot-stem" />
        </div>
      </div>

      <div
        className="timeline-years-clip"
        ref={clipRef}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="timeline-years-track" style={trackStyle}>
          {yearCopies.map((item) => (
            <button
              key={`${item.copy}-${item.year}`}
              type="button"
              className={`timeline-year${item.index === current ? ' active' : ''}`}
              style={{ width: YEAR_WIDTH }}
              onClick={() => goToPos(item.position)}
            >
              {item.year}
            </button>
          ))}
        </div>
      </div>

      <div className="timeline-content">
        {timelineItems.map((item, index) => (
          <div
            key={item.year}
            className={`timeline-panel${index === current ? ' active visible' : ''}`}
            data-index={index}
          >
            <div>
              <div className="timeline-panel-label">{item.label}</div>
              <p className="timeline-panel-body">{item.body}</p>
            </div>
            <div className="timeline-panel-image">
              <img src={item.image} alt={item.year} loading="lazy" />
            </div>
          </div>
        ))}
      </div>

      <div className="timeline-nav">
        <button className="timeline-nav-btn" type="button" aria-label="السنة التالية" onClick={() => goToPos(posRef.current + 1)}>
          →
        </button>
        <button className="timeline-nav-btn" type="button" aria-label="السنة السابقة" onClick={() => goToPos(posRef.current - 1)}>
          ←
        </button>
      </div>
    </section>
  );
}
