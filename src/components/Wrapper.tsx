interface Props {
  children: React.ReactNode;
  className?: string;
}

export default function Wrapper({ children, className }: Props) {
  return (
    <div
      className={` mx-auto px-4 sm:px-6 md:max-w-4xl lg:px-4 lg:max-w-[1000px]  xl:max-w-6xl ${className}`}
    >
      {children}
    </div>
  );
}
