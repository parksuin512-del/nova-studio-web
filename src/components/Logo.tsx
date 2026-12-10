type LogoProps = { className?: string; title?: string };

/**
 * NOVA wordmark rebuilt from the business card (Montserrat ExtraBold outlines).
 * V = left stroke in currentColor, right stroke in brand blue.
 * TODO: replace with the original vector logo file when Nova sends it.
 */
export function Logo({ className, title }: LogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 372 100"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path fill="currentColor" d="M7.8 86V7.6H26.1L69.3 59.8H60.7V7.6H82.4V86H64.2L20.9 33.8H29.6V86Z M133.6 87.6Q124.2 87.6 116.3 84.5Q108.3 81.5 102.5 76Q96.6 70.4 93.3 63Q90.1 55.6 90.1 46.8Q90.1 38 93.3 30.6Q96.6 23.2 102.5 17.6Q108.3 12.1 116.3 9.1Q124.2 6 133.6 6Q143.2 6 151.1 9.1Q159 12.1 164.8 17.6Q170.6 23.2 173.9 30.6Q177.2 38 177.2 46.8Q177.2 55.6 173.9 63.1Q170.6 70.5 164.8 76Q159 81.5 151.1 84.5Q143.2 87.6 133.6 87.6ZM133.6 69.2Q138.1 69.2 142 67.6Q145.9 66.1 148.7 63.1Q151.6 60.1 153.2 56Q154.8 51.8 154.8 46.8Q154.8 41.6 153.2 37.6Q151.6 33.5 148.7 30.5Q145.9 27.5 142 26Q138.1 24.4 133.6 24.4Q129.2 24.4 125.3 26Q121.4 27.5 118.6 30.5Q115.7 33.5 114.1 37.6Q112.5 41.6 112.5 46.8Q112.5 51.8 114.1 56Q115.7 60.1 118.6 63.1Q121.4 66.1 125.3 67.6Q129.2 69.2 133.6 69.2Z" />
      <polygon fill="currentColor" points="176,8 206,8 251,86 221,86" />
      <polygon fill="var(--color-blue)" points="267,8 297,8 251,86 221,86" />
      <path fill="currentColor" d="M282.4 86 317 7.6H338.9L373.6 86H350.5L323.4 18.5H332.2L305.1 86ZM301.4 70.8 307.1 54.4H345.4L351.1 70.8Z" />
    </svg>
  );
}
