
function WhyBrickChain() {
  const benefits = [
    {
      number: "01",
      title: "Transparent Information",
      description:
        "Explore property valuations, unit prices, availability and essential listing details in one place.",
      icon: "◈",
    },
    {
      number: "02",
      title: "Discover Opportunities",
      description:
        "Browse property listings and explore opportunities across different locations.",
      icon: "⌖",
    },
    {
      number: "03",
      title: "A Better Experience",
      description:
        "Find the information you need through a clean, organized and intuitive platform.",
      icon: "✳",
    },
    {
      number: "04",
      title: "Explore With Confidence",
      description:
        "Review property details and compare important information before making decisions.",
      icon: "↗",
    },
  ];

  return (
    <section className="why-section">
      <div className="why-heading">
        <p className="section-eyebrow">WHY BRICKCHAIN</p>

        <h2>
          A smarter way to
          <br />
          <span>explore real estate.</span>
        </h2>

        <p className="why-intro">
          Property discovery should feel simple, transparent
          and accessible. BrickChain brings essential property
          information together to help you explore with clarity.
        </p>

        <div className="why-decoration">
          <span>BRICKCHAIN</span>
          <div></div>
        </div>
      </div>

      <div className="why-grid">
        {benefits.map((benefit) => (
          <article className="why-card" key={benefit.number}>
            <div className="why-card-top">
              <span className="why-icon">{benefit.icon}</span>
              <span className="why-number">{benefit.number}</span>
            </div>

            <h3>{benefit.title}</h3>

            <p>{benefit.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default WhyBrickChain;
