import { CircleCheck, CircleX, Info, TriangleAlert, X } from "lucide-react"
import type React from "react"
import { useEffect, useRef, type JSX } from "react"
import type { NotificationProps } from "../types"
import './notification.css'


const iconsStyle: React.CSSProperties = { marginRight: '10px', backgroundColor: 'transparent', stroke: 'white' }

const icons: Record<string, JSX.Element> = {
  success: <CircleCheck style={iconsStyle} />,
  info: <Info style={iconsStyle} />,
  warning: <TriangleAlert style={iconsStyle} />,
  error: <CircleX style={iconsStyle} />
}

const animations: Record<string, string> = {
  fade: "fadeIn",
  pop: "popup",
  slide: "slideIn",
};

const Notification = ({ type = 'info', message, onClose, animation = 'slide' }: NotificationProps) => {
  const notificaitonRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (notificaitonRef.current) {
      notificaitonRef.current.focus()
    }
  }, [])

  const ariaRole = type === "error" || type === "warning" ? "alert" : "status";
  const ariaLive =
    type === "error" || type === "warning" ? "assertive" : "polite";

  return (
    <div
      className={`notification ${type} ${animations[animation]}`}
      role={ariaRole}
      aria-live={ariaLive}
      tabIndex={-1}
      ref={notificaitonRef}
    >
      {icons[type]}
      {message}
      <button className="closeBtn" onClick={() => onClose()}>
        <X style={{ backgroundColor: 'transparent', stroke: 'white' }} />
      </button>
    </div>
  )
}

export default Notification
