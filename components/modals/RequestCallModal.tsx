import { useTranslation } from "react-i18next";
import RedButton from "../buttons/RedButton";
import Input from "../elements/Input";
import TransitionModal from "./TransitionalModal";

export default function RequestCallModal({ open, close }: { open: boolean; close: () => void }) {
  const { t } = useTranslation();

  return (
    <TransitionModal open={open} onClose={close}>
      <div className="rounded min-w-115.5 flex flex-col px-4 py-6 gap-8 items-center">
        <Input name="full_name" placeholder={t("requestCall.fullName")} />
        <Input name="phone" placeholder={t("requestCall.phone")} />
        <RedButton label={t("requestCall.submit")} />
      </div>
    </TransitionModal>
  );
}
