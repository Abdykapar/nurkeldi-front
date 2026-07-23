import { useState } from "react";
import { useTranslation } from "react-i18next";
import GreenButton from "../buttons/GreenButton";
import Input from "../elements/Input";
import LabelWrapper from "../elements/LabelWrapper";
import EyeSlash from "../icons/EyeSlash";
import Sms from "../icons/Sms";
import TransitionModal from "./TransitionalModal";
import IconButton from "../buttons/IconButton";

export default function LoginModal({ open, close }: { open: boolean; close: () => void }) {
  const { t } = useTranslation();
  const [show, setShow] = useState(false);
  return (
    <TransitionModal open={open} onClose={close}>
      <div className="rounded min-w-88 flex flex-col px-4 py-6 gap-6 items-center text-[#303651]">
        <h3 className="text-[24px]">{t("login.title")}</h3>
        <LabelWrapper label={t("login.email")}>
          <Input name="email" placeholder={t("login.emailPlaceholder")} Suffix={Sms} />
        </LabelWrapper>
        <LabelWrapper label={t("login.password")}>
          <Input
            name="password"
            inputProps={{ type: show ? "text" : "password" }}
            placeholder={t("login.passwordPlaceholder")}
            Suffix={() => (
              <IconButton onClick={() => setShow(!show)}>
                <EyeSlash />
              </IconButton>
            )}
          />
        </LabelWrapper>
        <div className="flex flex-col gap-4 w-full mt-4">
          <GreenButton
            label={t("login.submit")}
            styles="rounded-[8px]! h-[48px] items-center justify-center"
          />

          <div className="text-[12px] flex gap-1">
            {t("login.forgotPassword")}
            <span className="text-(--color-red)">{t("login.resetPassword")}</span>
          </div>
        </div>
      </div>
    </TransitionModal>
  );
}
