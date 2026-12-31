import { Bell, Check, Lock } from "lucide-react";

export interface ToastProps {
  message: string;
  icon?: "check" | "lock" | "bell";
  visible: boolean;
}

export default function Toast({ message, icon = "check", visible }: ToastProps) {
  const Icon = icon === "lock" ? Lock : icon === "bell" ? Bell : Check;
  return (
    <div className={`toast glass${visible ? " show" : ""}`} role="status" aria-live="polite">
      <span className={`toast-ic ${icon}`}>
        <Icon size={16} strokeWidth={3} color="#fff" />
      </span>
      {message}
    </div>
  );
}
