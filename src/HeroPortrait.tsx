import phuc from './assets/teacher-phuc.webp'
import riley from './assets/teacher-riley.webp'

export default function HeroPortrait() {
  return (
    <svg className="hero-portrait" viewBox="0 0 640 453" role="img" aria-labelledby="hero-portrait-title">
      <title id="hero-portrait-title">Thầy Phúc và thầy Riley, bên trong hai vòng chữ của ESCAPE</title>
      <defs>
        <radialGradient id="hero-portrait-navy">
          <stop offset="0" stopColor="#1c4983" />
          <stop offset=".65" stopColor="#16396b" />
          <stop offset="1" stopColor="#102a55" />
        </radialGradient>
        <radialGradient id="hero-portrait-blue" cx=".48" cy=".35" r=".75">
          <stop stopColor="#5286c7" />
          <stop offset=".62" stopColor="#3565a4" />
          <stop offset="1" stopColor="#1b417c" />
        </radialGradient>
        <clipPath id="hero-portrait-clip">
          <circle cx="320" cy="321" r="253" />
        </clipPath>
        <path id="hero-arc-outer" d="M 71 321 A 249 249 0 0 1 569 321" />
      </defs>
      <g>
        <circle cx="320" cy="321" r="287" fill="url(#hero-portrait-navy)" />
        <circle className="hero-portrait-ring gold" cx="320" cy="321" r="286" />
        <circle cx="320" cy="321" r="225" fill="url(#hero-portrait-blue)" />
        <circle className="hero-portrait-ring blue" cx="320" cy="321" r="225" />
        <circle cx="320" cy="321" r="218" fill="none" stroke="#bad7ff" strokeOpacity=".28" />
        <g className="hero-portrait-sparks" fill="#ffe99b" aria-hidden="true">
          <path d="M85 131Q85 145 99 145Q85 145 85 159Q85 145 71 145Q85 145 85 131Z" />
          <path d="M565 164Q565 176 577 176Q565 176 565 188Q565 176 553 176Q565 176 565 164Z" />
          <circle cx="109" cy="107" r="2.6" /><circle cx="133" cy="77" r="2" />
          <circle cx="529" cy="102" r="2.5" /><circle cx="552" cy="132" r="2" />
          <circle cx="64" cy="199" r="2" /><circle cx="580" cy="224" r="2.4" />
        </g>
        <text className="hero-arc-text hero-arc-outer" textAnchor="middle">
          <textPath href="#hero-arc-outer" startOffset="50%">ESSENCE · SYSTEM · CONNECT · ARTICULATE · PUSH · EXPAND</textPath>
        </text>
        <g clipPath="url(#hero-portrait-clip)">
          <image className="hero-portrait-photo" href={riley} x="231" y="139" width="411" height="411" />
          <image className="hero-portrait-photo" href={phuc} x="0" y="132" width="428" height="428" />
        </g>
        <rect className="hero-portrait-caption" x="130" y="412" width="380" height="35" rx="17.5" />
        <text className="hero-arc-text hero-caption-text" x="320" y="436" textAnchor="middle">DEEP PROCESSING METHOD</text>
      </g>
    </svg>
  )
}
