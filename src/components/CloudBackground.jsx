function CloudBackground({ clouds, rainDrops, darkRain }) {
  return (
    <>
      <div className="sky-backdrop pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_8%,rgba(255,255,255,0.7),transparent_28%),radial-gradient(circle_at_80%_12%,rgba(255,255,255,0.48),transparent_24%),linear-gradient(180deg,rgba(227,237,247,0.4)_0%,rgba(201,215,232,0.26)_100%)]" />
      <div className="cloud-field pointer-events-none fixed inset-0" aria-hidden="true">
        {clouds.map((cloud, index) => (
          <div
            key={`${cloud.left}-${cloud.top}`}
            className="cloud absolute animate-[cloudFloat_var(--cloud-speed)_ease-in-out_infinite] opacity-[var(--cloud-opacity)] before:absolute before:inset-0 before:rounded-full before:bg-[radial-gradient(circle_at_22%_58%,rgba(255,255,255,0.95)_0,rgba(255,255,255,0.92)_22%,rgba(255,255,255,0)_52%),radial-gradient(circle_at_48%_36%,rgba(255,255,255,0.98)_0,rgba(255,255,255,0.92)_20%,rgba(255,255,255,0)_56%),radial-gradient(circle_at_74%_54%,rgba(255,255,255,0.94)_0,rgba(255,255,255,0.86)_18%,rgba(255,255,255,0)_48%),radial-gradient(circle_at_54%_72%,rgba(242,246,252,0.95)_0,rgba(242,246,252,0.7)_24%,rgba(242,246,252,0)_52%)] before:content-[''] before:blur-[12px] after:absolute after:inset-0 after:scale-[1.18] after:rounded-full after:bg-[radial-gradient(circle_at_22%_58%,rgba(255,255,255,0.95)_0,rgba(255,255,255,0.92)_22%,rgba(255,255,255,0)_52%),radial-gradient(circle_at_48%_36%,rgba(255,255,255,0.98)_0,rgba(255,255,255,0.92)_20%,rgba(255,255,255,0)_56%),radial-gradient(circle_at_74%_54%,rgba(255,255,255,0.94)_0,rgba(255,255,255,0.86)_18%,rgba(255,255,255,0)_48%),radial-gradient(circle_at_54%_72%,rgba(242,246,252,0.95)_0,rgba(242,246,252,0.7)_24%,rgba(242,246,252,0)_52%)] after:opacity-[0.55] after:content-[''] after:blur-[24px]"
            style={{
              '--cloud-top': cloud.top,
              '--cloud-left': cloud.left,
              '--cloud-width': `${cloud.width}px`,
              '--cloud-height': `${cloud.height}px`,
              '--cloud-speed': cloud.speed,
              '--cloud-opacity': cloud.opacity,
              '--cloud-delay': `${index * 1.4}s`,
              top: 'var(--cloud-top)',
              left: 'var(--cloud-left)',
              width: 'var(--cloud-width)',
              height: 'var(--cloud-height)',
              animationDelay: 'var(--cloud-delay)',
            }}
          />
        ))}
      </div>
      <div className="hero-cloud-mask pointer-events-none fixed inset-0" aria-hidden="true">
        <span className="mask-cloud mask-cloud-a absolute left-[12%] top-[20%] h-[180px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.35)_0%,rgba(255,255,255,0.08)_50%,transparent_72%)] blur-[42px]" />
        <span className="mask-cloud mask-cloud-b absolute bottom-[18%] left-[22%] h-[150px] w-[280px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.05)_50%,transparent_72%)] blur-[36px]" />
        <span className="mask-cloud mask-cloud-c absolute right-[10%] top-[34%] h-[170px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.06)_50%,transparent_72%)] blur-[40px]" />
      </div>
      <div
        className={`rain-layer pointer-events-none fixed inset-0 transition-opacity duration-300 ${
          darkRain ? 'visible opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      >
        {rainDrops.map((drop) => (
          <span
            key={drop.id}
            className="rain-drop absolute top-[-12%] h-[108px] w-[1.4px] animate-[rainFall_linear_infinite] bg-[linear-gradient(180deg,rgba(255,255,255,0),rgba(122,174,212,0.95))] [transform:rotate(10deg)]"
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
