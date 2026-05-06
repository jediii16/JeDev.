function CloudBackground({ clouds, rainDrops, darkRain }) {
  return (
    <>
      <div className="sky-backdrop" />
      <div className="cloud-field" aria-hidden="true">
        {clouds.map((cloud, index) => (
          <div
            key={`${cloud.left}-${cloud.top}`}
            className="cloud"
            style={{
              '--cloud-top': cloud.top,
              '--cloud-left': cloud.left,
              '--cloud-width': `${cloud.width}px`,
              '--cloud-height': `${cloud.height}px`,
              '--cloud-speed': cloud.speed,
              '--cloud-opacity': cloud.opacity,
              '--cloud-delay': `${index * 1.4}s`,
            }}
          />
        ))}
      </div>
      <div className="hero-cloud-mask" aria-hidden="true">
        <span className="mask-cloud mask-cloud-a" />
        <span className="mask-cloud mask-cloud-b" />
        <span className="mask-cloud mask-cloud-c" />
      </div>
      <div className={`rain-layer ${darkRain ? 'visible' : ''}`} aria-hidden="true">
        {rainDrops.map((drop) => (
          <span
            key={drop.id}
            className="rain-drop"
            style={{
              left: drop.left,
              animationDelay: drop.delay,
              animationDuration: drop.duration,
            }}
          />
        ))}
      </div>
    </>
  );
}

export default CloudBackground;
