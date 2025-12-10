import { ReactElement } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle,  } from "../ui/dialog"
interface ModalProps {
    title ? : string,
    isOpen?: boolean,
    body? : ReactElement,
    footer?: ReactElement,
    onCloe?: ()=>void
}
const Modal = ({title,body,isOpen ,onCloe , footer}:ModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onCloe} >
 
  <DialogContent>
    <DialogHeader>
      <DialogTitle>{title}</DialogTitle>
    </DialogHeader>
    <div className="mt-4">{body}</div>
    {footer && <div className="mt-4">{footer}</div>}
  </DialogContent>
</Dialog>
  )
}

export default Modal