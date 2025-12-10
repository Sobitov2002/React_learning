"use client"
import useModal from "@/hooks/usrModal"
import Modal from "../[ui]/modal"


const ModalActive = () => {
    const useregisterModal = useModal()

    const body = <div>Body elemnt</div>
    const footer = <div>footer elemnt</div>
  return (
    <Modal title="Create accaunt" body={body} footer={footer}
    isOpen={useregisterModal.isOpen} onCloe={useregisterModal.onClose}/>
  )
}

export default ModalActive