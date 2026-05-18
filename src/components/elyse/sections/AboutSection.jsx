import "./about-section.css";

function AboutSection() {
  return (
    <section className="about relative bg-[var(--color-surface)]">
      <div className="page-padding">
        <div className="container">
          <div className="wrap about-wrap">
            <div className="about-info">
              <div className="about-left">
                <div className="about-heading">
                  <div data-anim="element" className="caption">
                    <div className="about-kicker">(About)</div>
                  </div>
                  <h2 data-anim="split" className="subheading h5-glare mob-h7 uppercase ">
                    PURE THRILL <span className="h5 mob-h7">AXE-MEETS-ESCAPE 
</span>
                    <span> -BORN IN BHOPAL </span>
                    <span className="h5 mob-h7"> </span>{" "}
                    
                  </h2>
                </div>
                <div className="about-img">
                  <img 
                    src="https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/693881a350b370d1b613ff09_about-img--d.avif" 
                    loading="lazy" 
                    width="893" 
                    height="1376" 
                    alt="Modern living room with a beige sectional sofa, black low coffee table, large abstract wall art, and a floor-to-ceiling window with curtains." 
                    data-anim="img-paralax" 
                    className="img-full-cover" 
                  />
                  <div data-anim="img-overlay" className="img-overlay"></div>
                </div>
              </div>
              <div className="about-text-box">
                <p data-anim="element" className="b1">
                 House of Thrill didn't start with a business plan. It started with a question — why does Bhopal not have a place where people can truly let go?
                </p>
                <p data-anim="element" className="b1">
                  We set out to create something the city had never seen before: India's first arena combining axe throwing with fully immersive escape rooms. Every lane, every room, and every game is designed to demand your full presence — and reward it.
                </p>
                  <p data-anim="element" className="one-venue b1 uppercase">
               One venue. Four experiences. Zero ordinary.
                </p>
              </div>
            </div>

           <div data-anim="stagger-wrap" className="stats">
  
  <div className="stats-row-1">

    <div
      data-anim="stagger"
      className="stats-box stats-box-1"
    >
      <div className="h2 mob-h5">
        1
      </div>

      <p className="b1 mob-b4">
        India's first axe throwing & escape room arena — right here in Bhopal.
      </p>
    </div>

    <div
      data-anim="stagger"
      className="stats-box stats-box-2"
    >
      <div className="h2 mob-h5">
        4
      </div>

      <p className="b1 mob-b4">
        premium activities under one roof — axes, escapes, RC, and VR.
      </p>
    </div>

  </div>

  <div className="stats-row-2">

    <div
      data-anim="stagger"
      className="stats-box stats-box-3"
    >
      <div className="h2 mob-h5">
        2-8
      </div>

      <p className="b1 mob-b4">
        players per session — because the bigger the group, the bigger the thrill.
      </p>
    </div>

  </div>

  <div className="stats-row-3">

    <div
      data-anim="stagger"
      className="stats-box stats-box-4"
    >
      <div className="h2 mob-h5">
        100%
      </div>

      <div className="stats-box-4-text">
        <p className="b1 mob-b4">
          designed for adrenaline — every corner, every game, every moment.
        </p>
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

export default AboutSection;
