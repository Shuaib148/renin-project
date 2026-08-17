import clsx from 'clsx';

const Card = ({
  children,
  hover = false,
  className,
  padding = true,
  ...props
}) => {
  return (
    <div
      className={clsx(
        'card',
        hover && 'card-hover',
        padding && 'p-6',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
