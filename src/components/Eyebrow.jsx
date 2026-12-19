export const Eyebrow = ({ number, children, className = "" }) => (
  <h1 className={`eyebrow ${className}`}>
    <span className='eyebrow__num' aria-hidden='true'>
      {number}
    </span>
    {children}
  </h1>
);
