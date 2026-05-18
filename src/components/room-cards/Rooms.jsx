import { useEffect, useMemo, useState } from "react";
import { useElementScrollProgress } from "../../hooks/useElementScrollProgress.js";
import "./rooms.css";

const FEATURED_GAMES = [
  {
    titleLabel: "Resin Art Workshop",
    titleLines: ["Resin Art ", "Workshop"],
    textLabel:
      "Layer vibrant pigments, metallic details, and fluid pours to craft ocean-inspired resin pieces with guided artist support.",
    textLines: [
      "Layer vibrant pigments, metallic details, and fluid pours ",
      "to craft ocean-inspired resin pieces with guided artist support.",
    ],
    video: {
      src: "/events/resin.mp4",
      type: "video/mp4",
    },
    image: {
      src: "/events/resin.jpg",
      srcSet: "",
      alt: "Resin art event table with ocean-themed artwork in progress.",
    },
  },
  {
    titleLabel: "Coffee Brewing Session",
    titleLines: ["Coffee Brewing ", "Session"],
    textLabel:
      "Explore pour-over techniques, bean profiles, and extraction balance in a hands-on session curated for coffee lovers.",
    textLines: [
      "Explore pour-over techniques, bean profiles, and extraction ",
      "balance in a hands-on session curated for coffee lovers.",
    ],
    video: {
      src: "/events/coffee.mp4",
      type: "video/mp4",
    },
    image: {
      src: "/events/coffee.jpg",
      srcSet: "",
      alt: "Coffee dripper setup during a brewing workshop event.",
    },
  },
  {
    titleLabel: "Pottery Paint Jam",
    titleLines: ["Pottery Paint ", "Jam"],
    textLabel:
      "Paint clay pots, experiment with leafy motifs, and finish handcrafted keepsakes in a relaxed studio-style setup.",
    textLines: [
      "Paint clay pots, experiment with leafy motifs, and finish ",
      "handcrafted keepsakes in a relaxed studio-style setup.",
    ],
    video: {
      src: "/events/pottery.mp4",
      type: "video/mp4",
    },
    image: {
      src: "/events/pottery.jpg",
      srcSet: "",
      alt: "Pottery painting table with handcrafted decorative pieces.",
    },
  },
  {
    titleLabel: "Community Art Meetup",
    titleLines: ["Community Art ", "Meetup"],
    textLabel:
      "Join a social creator circle with guided prompts, collaborative making, and premium cafe vibes throughout the session.",
    textLines: [
      "Join a social creator circle with guided prompts, ",
      "collaborative making, and premium cafe vibes throughout the session.",
    ],
    video: {
      src: "/events/workshop.mp4",
      type: "video/mp4",
    },
    image: {
      src: "/events/workshop.jpg",
      srcSet: "",
      alt: "Participants attending a guided art meetup event.",
    },
  },
];

function clamp(value, min = 0, max = 1) {
  return Math.min(Math.max(value, min), max);
}

function getViewportSize() {
  if (typeof window === "undefined") {
    return { width: 1440, height: 900 };
  }

  return {
    width: window.innerWidth || 1440,
    height: window.innerHeight || 900,
  };
}

function getRoomLayout({ width, height }, heightScale) {
  const rem = 16;
  let mainWidth = 482;
  let mainHeight = 632;
  let sideWidth = 429;
  let sideHeight = 563;
  let textWidth = 476;

  if (width <= 420) {
    const mobilePad = clamp(width * 0.048, 1.05 * rem, 1.25 * rem);
    mainWidth = width - mobilePad * 2;
    mainHeight = Math.min(height * 0.66, 26.5 * rem);
    sideWidth = mainWidth;
    sideHeight = mainHeight;
    textWidth = mainWidth;
  } else if (width <= 640) {
    const mobilePad = clamp(width * 0.048, 1.05 * rem, 1.25 * rem);
    mainWidth = width - mobilePad * 2;
    mainHeight = Math.min(height * 0.66, 27 * rem);
    sideWidth = mainWidth;
    sideHeight = mainHeight;
    textWidth = mainWidth;
  } else if (height <= 640 && width >= 800) {
    mainWidth = clamp(width * 0.42, 24 * rem, 30 * rem);
    mainHeight = Math.min(height * 0.48, 22 * rem);
    sideWidth = mainWidth - 1.6 * rem;
    sideHeight = mainHeight - 2.2 * rem;
    textWidth = mainWidth - 0.45 * rem;
  } else if (width <= 991) {
    mainWidth = Math.min(width * 0.68, 26 * rem);
    mainHeight = Math.min(height * 0.52, 29 * rem);
    sideWidth = mainWidth - 1.9 * rem;
    sideHeight = mainHeight - 2.8 * rem;
    textWidth = Math.min(width * 0.66, 24 * rem);
  }

  return {
    mainWidth,
    mainHeight: Math.max(mainHeight * heightScale, mainHeight * 0.48),
    sideWidth,
    sideHeight: Math.max(sideHeight * heightScale, sideHeight * 0.48),
    textWidth,
    layoutHeight: mainHeight,
  };
}

function WrappedLines({ as: Tag, lines, label, className, align = "center", isActive }) {
  const Wrapper = Tag === "p" ? "span" : "div";

  return (
    <Tag className={className} aria-label={label}>
      {lines.map((line, index) => (
        <Wrapper
          aria-hidden="true"
          style={{
            position: "relative",
            display: "block",
            textAlign: align,
            overflow: "clip",
          }}
          key={`${label}-${index}`}
        >
          <Wrapper
            aria-hidden="true"
            style={{
              position: "relative",
              display: "block",
              textAlign: align,
              translate: "none",
              rotate: "none",
              scale: "none",
              transform: `translate(0px, ${isActive ? "0%" : "100%"})`,
              transitionDelay: `${index * 0.045}s`,
            }}
          >
            {line}
          </Wrapper>
        </Wrapper>
      ))}
    </Tag>
  );
}

function ProjectSlide({
  project,
  slideIndex,
  activeIndex,
  cloneId,
  cloneType,
  onSelect,
  scrollProgress,
}) {
  const isActive = slideIndex === activeIndex;
  const isPrev = slideIndex === (activeIndex + FEATURED_GAMES.length - 1) % FEATURED_GAMES.length;
  const isNext = slideIndex === (activeIndex + 1) % FEATURED_GAMES.length;
  const imageScale = isActive ? 1.01 + scrollProgress * 0.012 : 1.002 + scrollProgress * 0.004;
  const imageTranslateY = isActive ? 2 - scrollProgress * 4 : -scrollProgress * 2;
  const stateClasses = [
    "splide__slide",
    "projects-slide",
    cloneType ? "splide__slide--clone" : "",
    isActive ? "is-active" : "",
    isActive && !cloneType ? "is-visible" : "",
    isPrev ? "is-prev" : "",
    isNext ? "is-next" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const id = cloneId ?? `splide01-slide0${slideIndex + 1}`;

  return (
    <div
      className={stateClasses}
      id={id}
      role="button"
      aria-label={`Go to slide ${slideIndex + 1}`}
      aria-current={isActive ? "true" : undefined}
      aria-hidden={cloneType ? "true" : !isActive ? "true" : undefined}
      tabIndex={cloneType || !isActive ? -1 : 0}
      style={{ marginRight: "14rem", width: "calc(100% + 0rem)" }}
      onClick={() => onSelect(slideIndex)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(slideIndex);
        }
      }}
    >
      <div className="projects-slide-img">
        {isActive && project.video?.src ? (
          <video
            className="img-full-cover project-slide-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={project.image.src}
            style={{
              translate: "none",
              rotate: "none",
              scale: "none",
              transform: `translate3d(0px, ${imageTranslateY.toFixed(2)}px, 0px) scale(${imageScale.toFixed(4)})`,
            }}
          >
            <source src={project.video.src} type={project.video.type ?? "video/mp4"} />
          </video>
        ) : (
          <img
            className="img-full-cover"
            src={project.image.src}
            width="897"
            height="1176"
            alt={project.image.alt}
            sizes="(max-width: 991px) 90vw, 807px"
            data-anim="img-paralax"
            loading="lazy"
            srcSet={project.image.srcSet}
            style={{
              translate: "none",
              rotate: "none",
              scale: "none",
              transform: `translate3d(0px, ${imageTranslateY.toFixed(2)}px, 0px) scale(${imageScale.toFixed(4)})`,
            }}
          />
        )}
      </div>
    </div>
  );
}

export default function Rooms() {
  const [sectionRef, scrollProgress] = useElementScrollProgress("sticky");
  const [activeIndex, setActiveIndex] = useState(0);
  const [headingVisible, setHeadingVisible] = useState(false);
  const [viewportSize, setViewportSize] = useState(getViewportSize);
  const activePosition = useMemo(() => activeIndex + 2, [activeIndex]);
  const motionProgress = clamp(scrollProgress);
  const easedProgress = motionProgress * motionProgress * (3 - 2 * motionProgress);
  const baseRoomLayout = getRoomLayout(viewportSize, 1);
  const cardHeightReduction = Math.min(22, baseRoomLayout.layoutHeight * 0.055) * easedProgress;
  const cardHeightScale = 1 - cardHeightReduction / baseRoomLayout.layoutHeight;
  const roomLayout = getRoomLayout(viewportSize, cardHeightScale);
  const cardScrollY = -8 * easedProgress;
  const titleScrollY = 76 - 30 * easedProgress;
  const descScrollY = viewportSize.width <= 991 ? -30 * easedProgress : cardScrollY;
  const titleFade = 1;
  const descFade = 1;
  const roomMotionStyle = {
    "--rooms-kicker-y": "0px",
    "--rooms-title-y": `${titleScrollY}px`,
    "--rooms-card-y": `${cardScrollY}px`,
    "--rooms-text-y": `${descScrollY}px`,
    "--rooms-main-width": `${roomLayout.mainWidth}px`,
    "--rooms-main-height": `${roomLayout.mainHeight}px`,
    "--rooms-side-width": `${roomLayout.sideWidth}px`,
    "--rooms-side-height": `${roomLayout.sideHeight}px`,
    "--rooms-text-width": `${roomLayout.textWidth}px`,
    "--rooms-layout-height": `${roomLayout.layoutHeight}px`,
    "--rooms-title-opacity": `${titleFade}`,
    "--rooms-desc-opacity": `${descFade}`,
  };
  const projectTitlesStyle = {
    translate: "none",
    rotate: "none",
    scale: "none",
    opacity: headingVisible ? 1 : 0,
    transform: `translate3d(0px, ${titleScrollY}px, 0px)`,
  };
  const projectTextsStyle = {
    translate: "none",
    rotate: "none",
    scale: "none",
    opacity: 1,
    transform: `var(--project-text-base-transform, translateX(-50%)) translate3d(0px, ${descScrollY}px, 0px)`,
  };

  const goToSlide = (index) => {
    setActiveIndex((index + FEATURED_GAMES.length) % FEATURED_GAMES.length);
  };

  useEffect(() => {
    const updateViewportSize = () => {
      setViewportSize(getViewportSize());
    };

    updateViewportSize();
    window.addEventListener("resize", updateViewportSize);

    return () => window.removeEventListener("resize", updateViewportSize);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeadingVisible(entry.isIntersecting);
      },
      { threshold: 0.18 },
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, [sectionRef]);

  return (
    <section className="projects" ref={sectionRef} style={roomMotionStyle}>
      <div className="page-padding">
        <div className="container">
            <div
              className={`projects-heading${headingVisible ? " is-visible" : ""}`}
              aria-hidden="true"
            >
              <div className="projects-kicker">(events)</div>
            </div>
          <div className="wrap projects-wrap">
            <div
              className="splide projects-slider is-overflow is-initialized splide--loop splide--ltr splide--nav is-active"
              id="splide01"
              role="region"
              aria-roledescription="carousel"
            >

              <div
                className={`project-titles${headingVisible ? " is-visible" : ""}`}
                style={projectTitlesStyle}
              >
                {FEATURED_GAMES.map((project, index) => (
                  <div
                    className={`project-title${index === 0 ? " is-first" : ""}${
                      index === activeIndex ? " is-active" : ""
                    }`}
                    key={project.titleLabel}
                  >
                    <WrappedLines
                      as="h2"
                      className="h4 mob-h7"
                      label={project.titleLabel}
                      lines={project.titleLines}
                      isActive={index === activeIndex}
                    />
                  </div>
                ))}
              </div>

              <div
                className="splide__track projects-track splide__track--loop splide__track--ltr splide__track--nav"
                id="splide01-track"
                style={{ paddingLeft: "0px", paddingRight: "0px" }}
              >
                <div
                  className="splide__list projects-list"
                  id="splide01-list"
                  role="presentation"
                  style={{ "--active-position": activePosition }}
                >
                  <ProjectSlide
                    project={FEATURED_GAMES[1]}
                    slideIndex={1}
                    activeIndex={activeIndex}
                    cloneId="splide01-clone01"
                    cloneType="before"
                    onSelect={goToSlide}
                    scrollProgress={motionProgress}
                  />
                  <ProjectSlide
                    project={FEATURED_GAMES[2]}
                    slideIndex={2}
                    activeIndex={activeIndex}
                    cloneId="splide01-clone02"
                    cloneType="before"
                    onSelect={goToSlide}
                    scrollProgress={motionProgress}
                  />
                  {FEATURED_GAMES.map((project, index) => (
                    <ProjectSlide
                      project={project}
                      slideIndex={index}
                      activeIndex={activeIndex}
                      onSelect={goToSlide}
                      scrollProgress={motionProgress}
                      key={project.titleLabel}
                    />
                  ))}
                  <ProjectSlide
                    project={FEATURED_GAMES[0]}
                    slideIndex={0}
                    activeIndex={activeIndex}
                    cloneId="splide01-clone03"
                    cloneType="after"
                    onSelect={goToSlide}
                    scrollProgress={motionProgress}
                  />
                  <ProjectSlide
                    project={FEATURED_GAMES[1]}
                    slideIndex={1}
                    activeIndex={activeIndex}
                    cloneId="splide01-clone04"
                    cloneType="after"
                    onSelect={goToSlide}
                    scrollProgress={motionProgress}
                  />
                </div>
              </div>

              <ul
                className="splide__pagination projects-pagination splide__pagination--ltr"
                role="tablist"
                aria-label="Select a slide to show"
              >
                {FEATURED_GAMES.map((project, index) => (
                  <li role="presentation" key={project.titleLabel}>
                    <button
                      className={`splide__pagination__page projects-pagination-page${
                        index === activeIndex ? " is-active" : ""
                      }`}
                      type="button"
                      role="tab"
                      aria-controls={`splide01-slide0${index + 1}`}
                      aria-label={`Go to slide ${index + 1}`}
                      aria-selected={index === activeIndex ? "true" : "false"}
                      tabIndex={index === activeIndex ? undefined : -1}
                      onClick={() => goToSlide(index)}
                    >
                      <span>{`(${index + 1})`}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div
              data-anim="slideUp-once"
              className="project-texts"
              style={{
                ...projectTextsStyle,
              }}
            >
              {FEATURED_GAMES.map((project, index) => (
                <div
                  className={`project-text${index === 0 ? " is-first" : ""}${
                    index === activeIndex ? " is-active" : ""
                  }`}
                  key={project.textLabel}
                >
                  <WrappedLines
                    as="p"
                    className="b1"
                    label={project.textLabel}
                    lines={project.textLines}
                    align="start"
                    isActive={index === activeIndex}
                  />
                  <a
                    data-project-index={index}
                    data-open-modal=""
                    href="#"
                    className="btn stroke-btn in-project w-inline-block"
                    onClick={(event) => event.preventDefault()}
                  >
                    <div className="text-btn-01">LEARN MORE</div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
