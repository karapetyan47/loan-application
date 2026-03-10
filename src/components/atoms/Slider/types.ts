export interface SliderProps {
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  'aria-label': string;
  error?: boolean;
  className?: string;
  id?: string;
}
