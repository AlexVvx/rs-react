type LoadingSpinnerProps = {
  show: boolean;
};

export function LoadingSpinner({ show }: LoadingSpinnerProps) {
  return show ? <span>Loading weather forecast...</span> : '';
}
