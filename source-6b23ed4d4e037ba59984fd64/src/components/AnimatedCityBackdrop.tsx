export function AnimatedCityBackdrop() {
  return (
    <div className="hero-city-backdrop" aria-hidden="true">
      <div className="hero-city-haze hero-city-haze-cyan" />
      <div className="hero-city-haze hero-city-haze-crimson" />
      <div className="hero-city-wordmark">NEXUS</div>
      <svg
        className="hero-city-skyline"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMax slice"
        focusable="false"
      >
        <defs>
          <pattern id="city-facade" width="32" height="38" patternUnits="userSpaceOnUse">
            <rect width="32" height="38" fill="#080d16" />
            <rect x="7" y="8" width="5" height="11" fill="var(--suit-accent)" opacity="0.56" />
            <rect x="20" y="8" width="5" height="11" fill="var(--suit-secondary)" opacity="0.28" />
            <rect x="7" y="25" width="5" height="7" fill="var(--suit-primary)" opacity="0.32" />
            <rect x="20" y="25" width="5" height="7" fill="var(--suit-accent)" opacity="0.26" />
          </pattern>
        </defs>

        <rect width="1600" height="900" fill="rgba(5, 8, 15, 0.12)" />
        <g className="hero-city-distant">
          <path d="M0 900V540h110v-70h74v430h90V610h95v-95h105v385h90V560h88v-80h112v420h90V590h116v-90h105v400h95V550h112v-65h120v415H0Z" />
        </g>
        <g className="hero-city-buildings">
          <path d="M0 900V410h158v490z" />
          <path d="M178 900V550h105v-76h70v426z" />
          <path d="M378 900V330h170v570z" />
          <path d="M570 900V520h95v-90h94v470z" />
          <path d="M784 900V390h144v-84h108v594z" />
          <path d="M1065 900V520h130V390h95v-56h130v566z" />
          <path d="M1450 900V470h150v430z" />
        </g>
        <g className="hero-city-signals">
          <path d="M0 525 C250 450 330 630 590 540 S1030 420 1600 510" />
          <path d="M150 360 C390 445 560 380 760 460 S1180 585 1510 430" />
          <path d="M400 0 C450 210 670 280 860 405 S1260 560 1600 610" />
        </g>
      </svg>
      <div className="hero-city-vignette" />
    </div>
  );
}
