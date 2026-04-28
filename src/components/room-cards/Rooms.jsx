import { useEffect, useMemo, useState } from "react";
import "./rooms.css";

const FEATURED_GAMES = [
  {
    titleLabel: "Prison Escape",
    titleLines: ["Prison ", "Escape"],
    textLabel:
      "Break out before the guards return, solving locked-cell puzzles, hidden clues, and high-pressure challenges with your crew.",
    textLines: [
      "Break out before the guards return, ",
      "solving locked-cell puzzles, hidden ",
      "clues, and high-pressure challenges ",
      "with your crew.",
    ],
    image: {
      src: "https://images.pexels.com/photos/16293842/pexels-photo-16293842.jpeg?auto=compress&cs=tinysrgb&w=897&h=1176&fit=crop",
      srcSet: "",
      alt: "Rows of prison cells and steel bars for a prison escape room game.",
    },
  },
  {
    titleLabel: "Treasure Hunt",
    titleLines: ["Treasure ", "Hunt"],
    textLabel:
      "Follow maps, crack ancient codes, and uncover secret compartments in a race to claim the treasure before time runs out.",
    textLines: [
      "Follow maps, crack ancient codes, ",
      "and uncover secret compartments ",
      "in a race to claim the treasure ",
      "before time runs out.",
    ],
    image: {
      src: "https://images.pexels.com/photos/7367861/pexels-photo-7367861.jpeg?auto=compress&cs=tinysrgb&w=897&h=1176&fit=crop",
      srcSet: "",
      alt: "Treasure box filled with coins and jewelry for a treasure hunt escape room game.",
    },
  },
  {
    titleLabel: "Countdown",
    titleLines: ["Count", "down"],
    textLabel:
      "Every second matters as your team decodes alarms, wires, and final clues to stop the countdown before it hits zero.",
    textLines: [
      "Every second matters as your team ",
      "decodes alarms, wires, and final ",
      "clues to stop the countdown before ",
      "it hits zero.",
    ],
    image: {
      src: "https://images.pexels.com/photos/29483111/pexels-photo-29483111.jpeg?auto=compress&cs=tinysrgb&w=897&h=1176&fit=crop",
      srcSet: "",
      alt: "Escape room timer and lock puzzle props for a countdown game.",
    },
  },
];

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

function ProjectSlide({ project, slideIndex, activeIndex, cloneId, cloneType, onSelect }) {
  const isActive = slideIndex === activeIndex;
  const isPrev = slideIndex === (activeIndex + FEATURED_GAMES.length - 1) % FEATURED_GAMES.length;
  const isNext = slideIndex === (activeIndex + 1) % FEATURED_GAMES.length;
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
            transform: isActive
              ? "translate(0%, 1.0329%) translate3d(0px, 0px, 0px) scale(1.0034, 1.0034)"
              : "translate(0px, 0px)",
          }}
        />
      </div>
    </div>
  );
}

export default function Rooms() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePosition = useMemo(() => activeIndex + 2, [activeIndex]);

  const goToSlide = (index) => {
    setActiveIndex((index + FEATURED_GAMES.length) % FEATURED_GAMES.length);
  };

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % FEATURED_GAMES.length);
    }, 1900);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="projects">
      <div className="page-padding">
        <div className="container">
          <div className="wrap projects-wrap">
            <div
              className="splide projects-slider is-overflow is-initialized splide--loop splide--ltr splide--nav is-active"
              id="splide01"
              role="region"
              aria-roledescription="carousel"
            >
              <div className="projects-heading">
                <div
                  data-anim="element"
                  className="caption"
                  style={{
                    translate: "none",
                    rotate: "none",
                    scale: "none",
                    opacity: 1,
                    transform: "translate3d(0px, 0px, 0px)",
                  }}
                >
                  <div className="h6 mob-h8">(featured games)</div>
                </div>
              </div>

              <div className="project-titles">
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
                  />
                  <ProjectSlide
                    project={FEATURED_GAMES[2]}
                    slideIndex={2}
                    activeIndex={activeIndex}
                    cloneId="splide01-clone02"
                    cloneType="before"
                    onSelect={goToSlide}
                  />
                  {FEATURED_GAMES.map((project, index) => (
                    <ProjectSlide
                      project={project}
                      slideIndex={index}
                      activeIndex={activeIndex}
                      onSelect={goToSlide}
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
                  />
                  <ProjectSlide
                    project={FEATURED_GAMES[1]}
                    slideIndex={1}
                    activeIndex={activeIndex}
                    cloneId="splide01-clone04"
                    cloneType="after"
                    onSelect={goToSlide}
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
                    ></button>
                  </li>
                ))}
              </ul>
            </div>

            <div
              data-anim="slideUp-once"
              className="project-texts"
              style={{
                translate: "none",
                rotate: "none",
                scale: "none",
                opacity: 1,
                transform: "translate3d(0px, 0px, 0px)",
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
