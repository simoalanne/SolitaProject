import { useEffect, useState } from "react";
import "../styles/toastMessage.css";

/** Shows the message for a while. Give it a new `key` to show it again. */
const ToastMessage = ({
  message,
  displayTime = 2500,
}: {
  message: string;
  displayTime?: number;
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), displayTime);
    return () => clearTimeout(timer);
  }, [displayTime]);

  return isVisible && <p className="toast-message">{message}</p>;
};

export default ToastMessage;
