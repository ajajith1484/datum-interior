export const src = (name, small) => `/images/${name}${small ? '-960' : ''}.webp`;

export default function Img({ name, alt = '', sizes = '100vw', eager, className, ...rest }) {
  return (
    <img
      src={src(name)}
      srcSet={`${src(name, true)} 960w, ${src(name)} 2048w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
      className={className}
      {...rest}
    />
  );
}
