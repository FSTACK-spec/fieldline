// Letter outlines in the coordinate system of the reference, cropped to the ink bounds.
const e =
  "M50 30H16.5C17 37 20.4 40.5 25.5 40.5C30 40.5 32.2 38.8 33.4 35.4H49.7C47.8 46.6 38.9 53.4 25.3 53.4C10.1 53.4 0 43 0 26.8C0 11.6 9.5 0 25 0C41.3 0 50 11.4 50 28ZM16.7 21H33.1C32.6 15.8 29.9 12.3 25 12.3C20.3 12.3 17.4 15.3 16.7 21Z";
const i = "M0 0H16V12H0ZM0 16.4H16V67H0Z";

export default function Wordmark() {
  return (
    <svg
      viewBox="0 0 318 68.5"
      aria-hidden="true"
      fill="currentColor"
      fillRule="evenodd"
    >
      <path d="M0 4H46V17.4H17V30.6H42.1V43.7H17V67H0Z" />
      <path transform="translate(47.5)" d={i} />
      <path transform="translate(64.2 15)" d={e} />
      <path d="M115 0H131V67H115Z" />
      <path
        transform="translate(131.8)"
        d="M33.5 0H49.6V67H33.5V62.3C30.4 66.6 26.6 68.4 21 68.4C8.1 68.4 0 58.5 0 41.8C0 25.8 8.4 15 21 15C26.4 15 30.6 17 33.5 21ZM16.5 41.8C16.5 50.5 19.3 55.5 25 55.5C30.5 55.5 33.7 50.5 33.7 41.8C33.7 33.1 30.7 28.1 25 28.1C19.5 28.1 16.5 33.1 16.5 41.8Z"
      />
      <path d="M183.3 0H199.3V67H183.3Z" />
      <path transform="translate(201.4)" d={i} />
      <path
        transform="translate(219.6)"
        d="M0 16.4H16V22.3C19 17.6 23.8 15 30.1 15C41.3 15 47.9 22 47.9 33.8V67H31.8V36.8C31.8 31.1 29.1 28 24.4 28C19.1 28 16 32.1 16 38.5V67H0Z"
      />
      <path transform="translate(268 15)" d={e} />
    </svg>
  );
}
