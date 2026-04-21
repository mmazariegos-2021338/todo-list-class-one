import { Button } from 'react-bootstrap';
import './AddingMobileButton.scss';

interface AddingMobileButtonProps {
  onClick: () => void;
}

export function AddingMobileButton({ onClick }: AddingMobileButtonProps) {
  return (
    <Button
      type="button"
      className="adding-mobile-button rounded-pill"
      onClick={onClick}
    >
      + Agregar meta
    </Button>
  );
}
