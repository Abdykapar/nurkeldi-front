import RedButton from "../buttons/RedButton";
import Input from "../elements/Input";
import TransitionModal from "./TransitionalModal";

export default function RequestCallModal({ open, close }: { open: boolean; close: () => void }) {
  return (
    <TransitionModal open={open} onClose={close}>
      <div className="rounded min-w-115.5 flex flex-col px-4 py-6 gap-8 items-center">
        <Input name="full_name" placeholder="Ваше ФИО" />
        <Input name="phone" placeholder="Номер телефона" />
        <RedButton label="Заказать звонок" />
      </div>
    </TransitionModal>
  );
}
