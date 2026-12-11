import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className, hover = false }: CardProps): React.JSX.Element {
  return (
    <div
      className={cn(
        'bg-white rounded-xl shadow-soft overflow-hidden',
        hover && 'transition-all duration-300 hover:shadow-float hover:-translate-y-1',
        className,
      )}
    >
      {children}
    </div>
  );
}
