import { useCallback, useState } from "react";
import GreenButton from "../buttons/GreenButton";
import Input from "../elements/Input";
import LabelWrapper from "../elements/LabelWrapper";
import EyeSlash from "../icons/EyeSlash";
import Sms from "../icons/Sms";
import TransitionModal from "./TransitionalModal";
import IconButton from "../buttons/IconButton";

export default function LoginModal({ open, close }: { open: boolean; close: () => void }) {
  const [show, setShow] = useState(false);
  return (
    <TransitionModal open={open} onClose={close}>
      <div className="rounded min-w-88 flex flex-col px-4 py-6 gap-6 items-center text-[#303651]">
        <h3 className="text-[24px]">Войти в кабинет</h3>
        <LabelWrapper label="E-mail">
          <Input name="email" placeholder="anadearmas@gmail.com" Suffix={Sms} />
        </LabelWrapper>
        <LabelWrapper label="Password">
          <Input
            name="password"
            inputProps={{ type: show ? "text" : "password" }}
            placeholder="Enter your password"
            Suffix={() => (
              <IconButton onClick={() => setShow(!show)}>
                <EyeSlash />
              </IconButton>
            )}
          />
        </LabelWrapper>
        <div className="flex flex-col gap-4 w-full mt-4">
          <GreenButton label="Log in" styles="rounded-[8px]! h-[48px] items-center justify-center" />

          <div className="text-[12px] flex gap-1">
            Did you forget your password?
            <span className="text-(--color-red)">Reset your Password</span>
          </div>
        </div>
      </div>
    </TransitionModal>
  );
}
