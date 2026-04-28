import { useEffect, useMemo, useRef, useState } from "react";
import "./services.css";

const AMENITIES = [
  {
    titleLabel: "AXE THROWING",
    titleLines: ["AXE ", "THROWING"],
    textLabel:
      "Step into the lane, lock your stance, and send steel into the bullseye with guided axe throwing sessions built for groups and first-timers.",
    textLines: [
      "Step into the lane, lock your ",
      "stance, and send steel into the ",
      "bullseye with guided axe throwing ",
      "sessions built for groups and ",
      "first-timers.",
    ],
    bigImage: {
      src: "https://images.pexels.com/photos/14072166/pexels-photo-14072166.jpeg?auto=compress&cs=tinysrgb&w=1442&h=1815&fit=crop",
      width: 1442,
      height: 1815,
      alt: "Person throwing an axe toward a target inside an axe throwing lane.",
      objectPosition: "50% 50%",
    },
    smallImage: {
      src: "https://images.pexels.com/photos/14072137/pexels-photo-14072137.jpeg?auto=compress&cs=tinysrgb&w=893&h=1080&fit=crop",
      width: 893,
      height: 1080,
      alt: "Axe lodged in the center rings of a wooden target.",
      objectPosition: "50% 50%",
    },
  },
  {
    titleLabel: "VR GAMES",
    titleLines: ["VR ", "GAMES"],
    textLabel:
      "Put on the headset and jump into immersive VR worlds with fast-paced challenges, multiplayer missions, and arcade-style action.",
    textLines: [
      "Put on the headset and jump into ",
      "immersive VR worlds with fast-paced ",
      "challenges, multiplayer missions, ",
      "and arcade-style action.",
    ],
    bigImage: {
      src: "https://images.pexels.com/photos/7241640/pexels-photo-7241640.jpeg?auto=compress&cs=tinysrgb&w=1442&h=1815&fit=crop",
      width: 1442,
      height: 1815,
      alt: "Gamer wearing a virtual reality headset and playing an immersive game.",
      objectPosition: "50% 38%",
    },
    smallImage: {
      src: "https://images.pexels.com/photos/6615031/pexels-photo-6615031.jpeg?auto=compress&cs=tinysrgb&w=893&h=1080&fit=crop",
      width: 893,
      height: 1080,
      alt: "Player holding VR controllers during a virtual reality game.",
      objectPosition: "50% 45%",
    },
  },
  {
    titleLabel: "RC TRUCK",
    titleLines: ["RC ", "TRUCK"],
    textLabel:
      "Take control of rugged RC trucks and race through turns, ramps, and technical track sections built for quick reflexes and bragging rights.",
    textLines: [
      "Take control of rugged RC trucks ",
      "and race through turns, ramps, ",
      "and technical track sections built ",
      "for quick reflexes and bragging ",
      "rights.",
    ],
    bigImage: {
      src: "https://images.pexels.com/photos/34080786/pexels-photo-34080786.jpeg?auto=compress&cs=tinysrgb&w=1442&h=1815&fit=crop",
      width: 1442,
      height: 1815,
      alt: "Remote controlled off-road truck driving over rough terrain.",
      objectPosition: "50% 50%",
    },
    smallImage: {
      src: "https://images.pexels.com/photos/6779864/pexels-photo-6779864.jpeg?auto=compress&cs=tinysrgb&w=893&h=1080&fit=crop",
      width: 893,
      height: 1080,
      alt: "RC off-road vehicle climbing across an outdoor track.",
      objectPosition: "50% 52%",
    },
  },
];

const SLIDE_COUNT = AMENITIES.length;
const TRACK_TRIGGER_COUNT = SLIDE_COUNT + 1;
const MASK_STRIPES = 30;
const MASK_STAGGER = 0.1;

function clamp(value, min = 0, max = 1) {
  return Math.min(Math.max(value, min), max);
}

function easeInOutCubic(value) {
  const t = clamp(value);

  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function getRevealProgress(scrollProgress, slideIndex) {
  if (slideIndex === 0) {
    return 1;
  }

  const start = slideIndex / TRACK_TRIGGER_COUNT;
  const end = (slideIndex + 1) / TRACK_TRIGGER_COUNT;

  return easeInOutCubic((scrollProgress - start) / (end - start));
}

function getMaskGradient(revealProgress) {
  const stripeSize = 100 / MASK_STRIPES;
  const waveDistance = stripeSize + (MASK_STRIPES - 1) * MASK_STAGGER;

  return `linear-gradient(0deg, ${Array.from({ length: MASK_STRIPES }, (_, index) => {
    const start = index * stripeSize;
    const end = start + stripeSize;
    const revealed = clamp(revealProgress * waveDistance - index * MASK_STAGGER, 0, stripeSize);
    const revealEnd = start + revealed;

    if (revealed >= stripeSize) {
      return `black ${start}% ${end}%`;
    }

    return `black ${start}% ${revealEnd}%, transparent ${revealEnd}% ${end}%`;
  }).join(", ")})`;
}

function getSlideMotion(scrollProgress, slideIndex) {
  if (slideIndex === 0) {
    const outStart = 1 / TRACK_TRIGGER_COUNT;
    const outEnd = 2 / TRACK_TRIGGER_COUNT;
    const outProgress = easeInOutCubic((scrollProgress - outStart) / (outEnd - outStart));
    const y = scrollProgress < outStart ? 0 : -100 * outProgress;

    return {
      y,
      visibility: y > -99 ? "visible" : "hidden",
      opacity: 1 - outProgress,
    };
  }

  if (slideIndex === SLIDE_COUNT - 1) {
    const inStart = slideIndex / TRACK_TRIGGER_COUNT;
    const inEnd = (slideIndex + 1) / TRACK_TRIGGER_COUNT;
    const inProgress = easeInOutCubic((scrollProgress - inStart) / (inEnd - inStart));
    const y = scrollProgress < inStart ? 100 : 100 * (1 - inProgress);

    return {
      y,
      visibility: y < 99 ? "visible" : "hidden",
      opacity: inProgress,
    };
  }

  const inStart = slideIndex / TRACK_TRIGGER_COUNT;
  const inEnd = (slideIndex + 1) / TRACK_TRIGGER_COUNT;
  const outStart = (slideIndex + 1) / TRACK_TRIGGER_COUNT;
  const outEnd = (slideIndex + 2) / TRACK_TRIGGER_COUNT;

  if (scrollProgress < inStart) {
    return { y: 100, visibility: "hidden", opacity: 0 };
  }

  if (scrollProgress <= inEnd) {
    const inProgress = easeInOutCubic((scrollProgress - inStart) / (inEnd - inStart));
    const y = 100 * (1 - inProgress);

    return {
      y,
      visibility: "visible",
      opacity: inProgress,
    };
  }

  if (scrollProgress <= outEnd) {
    const outProgress = easeInOutCubic((scrollProgress - outStart) / (outEnd - outStart));
    const y = -100 * outProgress;

    return {
      y,
      visibility: "visible",
      opacity: 1 - outProgress,
    };
  }

  return { y: -100, visibility: "hidden", opacity: 0 };
}

function getLineStyle(motion, index) {
  return {
    position: "relative",
    display: "block",
    textAlign: "start",
    translate: "none",
    rotate: "none",
    scale: "none",
    transform: `translate(0px, ${motion.y}%)`,
    transitionDelay: `${index * 0.035}s`,
  };
}

function SplitLines({ as: Tag, label, className, lines, motion, dataAmenitiesAnim }) {
  const LineWrapper = Tag === "p" ? "span" : "div";

  return (
    <Tag data-amenities-anim={dataAmenitiesAnim} className={className} aria-label={label}>
      {lines.map((line, index) => (
        <LineWrapper
          aria-hidden="true"
          style={{
            position: "relative",
            display: "block",
            textAlign: "start",
            overflow: "clip",
          }}
          key={`${label}-${index}`}
        >
          <LineWrapper aria-hidden="true" style={getLineStyle(motion, index)}>
            {line}
          </LineWrapper>
        </LineWrapper>
      ))}
    </Tag>
  );
}

function Services() {
  const trackRef = useRef(null);
  const frameRef = useRef(null);
  const watchFrameRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      frameRef.current = null;

      if (!trackRef.current) {
        return;
      }

      const rect = trackRef.current.getBoundingClientRect();
      const distance = Math.max(1, rect.height - window.innerHeight);
      const scrollTop =
        window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      const trackTop = rect.top + scrollTop;
      const nextProgress = clamp((scrollTop - trackTop) / distance);

      setScrollProgress((currentProgress) => {
        if (Math.abs(currentProgress - nextProgress) < 0.001) {
          return currentProgress;
        }

        return nextProgress;
      });
    };

    const requestUpdate = () => {
      if (frameRef.current !== null) {
        return;
      }

      frameRef.current = window.requestAnimationFrame(updateProgress);
    };

    const watchWhileNearViewport = () => {
      if (!trackRef.current) {
        return;
      }

      const rect = trackRef.current.getBoundingClientRect();
      const isNearViewport = rect.top < window.innerHeight && rect.bottom > 0;

      if (isNearViewport) {
        requestUpdate();
        watchFrameRef.current = window.requestAnimationFrame(watchWhileNearViewport);
      } else {
        watchFrameRef.current = null;
      }
    };

    const requestWatch = () => {
      requestUpdate();

      if (watchFrameRef.current === null) {
        watchFrameRef.current = window.requestAnimationFrame(watchWhileNearViewport);
      }
    };

    requestUpdate();
    window.addEventListener("scroll", requestWatch, { passive: true });
    window.addEventListener("wheel", requestWatch, { passive: true });
    window.addEventListener("touchmove", requestWatch, { passive: true });
    window.addEventListener("resize", requestWatch);

    return () => {
      window.removeEventListener("scroll", requestWatch);
      window.removeEventListener("wheel", requestWatch);
      window.removeEventListener("touchmove", requestWatch);
      window.removeEventListener("resize", requestWatch);

      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }

      if (watchFrameRef.current !== null) {
        window.cancelAnimationFrame(watchFrameRef.current);
      }
    };
  }, []);

  const progressOffset = Math.min(
    SLIDE_COUNT - 1,
    scrollProgress * TRACK_TRIGGER_COUNT,
  ) * 100;
  const imageProgress = useMemo(
    () => AMENITIES.map((_, index) => getRevealProgress(scrollProgress, index)),
    [scrollProgress],
  );

  return (
    <section className="amenities">
      <div className="page-padding">
        <div className="container">
          <div data-amenities-anim="track" className="anim-track" ref={trackRef}>
            <div data-amenities-anim="sticky" className="wrap amenities-wrap">
              <div
                data-amenities-anim="images-container"
                className="amenities-images-container"
              >
                <div className="amenities-images-big">
                  {AMENITIES.map((amenity, index) => {
                    const revealProgress = imageProgress[index];
                    const isFirst = index === 0;

                    return (
                      <div
                        data-amenities-anim="big-image"
                        className={`amenities-slide-imgs${isFirst ? " is-first" : ""}`}
                        style={{
                          "--mask-gradient": isFirst
                            ? "linear-gradient(black, black)"
                            : getMaskGradient(revealProgress),
                          translate: "none",
                          rotate: "none",
                          scale: "none",
                          opacity: isFirst || revealProgress > 0 ? 1 : 0,
                          transform: "translate(0px, 0px)",
                          zIndex: index + 1,
                        }}
                        key={amenity.bigImage.src}
                      >
                        <img
                          src={amenity.bigImage.src}
                          loading="lazy"
                          width={amenity.bigImage.width}
                          height={amenity.bigImage.height}
                          alt={amenity.bigImage.alt}
                          srcSet={amenity.bigImage.srcSet}
                          sizes="(max-width: 1442px) 100vw, 1442px"
                          style={{ objectPosition: amenity.bigImage.objectPosition }}
                          className="img-full-cover"
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="amenities-images-small">
                  {AMENITIES.map((amenity, index) => (
                    <div
                      data-amenities-anim="small-image"
                      className={`amenities-slide-img-inner${index === 0 ? " is-first" : ""}`}
                      style={{
                        clipPath: `inset(${(1 - imageProgress[index]) * 100}% 0% 0%)`,
                        zIndex: index + 1,
                      }}
                      key={amenity.smallImage.src}
                    >
                      <img
                        src={amenity.smallImage.src}
                        loading="lazy"
                        width={amenity.smallImage.width}
                        height={amenity.smallImage.height}
                        alt={amenity.smallImage.alt}
                        srcSet={amenity.smallImage.srcSet}
                        sizes={amenity.smallImage.srcSet ? "(max-width: 893px) 100vw, 893px" : undefined}
                        style={{ objectPosition: amenity.smallImage.objectPosition }}
                        className="img-full-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="amenities-texts-container">
                <div className="amenities-progress" aria-hidden="true">
                  <div
                    className="amenities-progress-line"
                    style={{
                      transform: `translate3d(0px, ${progressOffset}%, 0px)`,
                    }}
                  ></div>
                </div>
                <div className="amenities-slide-copy">
                  {AMENITIES.map((amenity, index) => {
                    const motion = getSlideMotion(scrollProgress, index);

                    return (
                      <div
                        className={`amenities-slide-box${index === 0 ? " is-first" : ""}`}
                        style={{
                          visibility: motion.visibility,
                          opacity: motion.opacity,
                        }}
                        key={amenity.titleLabel}
                      >
                        <SplitLines
                          as="h2"
                          dataAmenitiesAnim="title"
                          className="h5 mob-h6"
                          label={amenity.titleLabel}
                          lines={amenity.titleLines}
                          motion={motion}
                        />
                        <div className="amenities-slide-text">
                          <SplitLines
                            as="p"
                            dataAmenitiesAnim="text"
                            className="b1"
                            label={amenity.textLabel}
                            lines={amenity.textLines}
                            motion={motion}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div data-amenities-anim="triggers" className="amenities-triggers">
              {Array.from({ length: TRACK_TRIGGER_COUNT }, (_, index) => (
                <div
                  data-amenities-anim={index < SLIDE_COUNT ? "trigger" : undefined}
                  className={`amenities-trigger${index === TRACK_TRIGGER_COUNT - 1 ? " is-last" : ""}`}
                  key={index}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
