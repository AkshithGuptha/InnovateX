import { CheckIcon } from './Icons';
import './Toast.css';

const Toast = ({ message }) => {
  if (!message) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast-icon">
        <CheckIcon />
      </span>
      <span>{message}</span>
    </div>
  );
};

export default Toast;
