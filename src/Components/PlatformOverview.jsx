
function PlatformOverview() {
  const features = [
    {
      number: "01",
      title: "Discover Properties",
      description:
        "Explore property listings and discover opportunities across different locations.",
    },
    {
      number: "02",
      title: "Explore Opportunities",
      description:
        "Review property valuations, unit pricing, availability and important listing details.",
    },
    {
      number: "03",
      title: "Make Informed Decisions",
      description:
        "Access the information you need to evaluate properties and find opportunities that match your goals.",
    },
  ];

  return (
    <section className="overview-section">
      <div className="overview-heading">
        <div>
          <p className="section-eyebrow">THE BRICKCHAIN EXPERIENCE</p>
          <h2>
            Real estate discovery,
            <br />
            <span>made more accessible.</span>
          </h2>
        </div>

        <p className="overview-intro">
          BrickChain brings property opportunities and
          essential listing information together in one
          convenient platform.
        </p>
      </div>

      <div className="overview-grid">
        {features.map((feature) => (
          <article className="overview-card" key={feature.number}>
            <span className="overview-number">{feature.number}</span>

            <div className="overview-card-line"></div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default PlatformOverview;
