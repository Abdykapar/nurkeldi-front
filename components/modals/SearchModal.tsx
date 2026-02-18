import Input from "../elements/Input";
import SearchIcon from "../icons/SearchIcon";
import TransitionModal from "./TransitionalModal";

function Result() {
  return (
    <div className="rounded pt-6 pb-4 px-4 flex-col bg-white">
      <div className="flex py-2.5 gap-4 items-center border-b-[0.5px] text-[#303651]">
        <SearchIcon color="#303651" />
        <p> Lorem Ipsum has been the industry standard dummy text ever </p>
      </div>
      <div className="flex py-2.5 gap-4 items-center border-b-[0.5px] text-[#303651]">
        <SearchIcon color="#303651" />
        <p> Lorem Ipsum has been the industry standard dummy text ever </p>
      </div>
      <div className="flex py-2.5 gap-4 items-center border-b-[0.5px] text-[#303651]">
        <SearchIcon color="#303651" />
        <p> Lorem Ipsum has been the industry standard dummy text ever </p>
      </div>
      <div className="flex py-2.5 gap-4 items-center text-[#303651]">
        <SearchIcon color="#303651" />
        <p> Lorem Ipsum has been the industry standard dummy text ever </p>
      </div>
    </div>
  );
}

export default function SearchModal({ open, close }: { open: boolean; close: () => void }) {
  return (
    <TransitionModal
      open={open}
      onClose={close}
      customStyle={{
        width: "55%",
        top: "15%",
        backgroundColor: "inherit",
        transform: "translateX(-50%)",
        boxShadow: 0
      }}
    >
      <div className="flex flex-col gap-8">
        <Input
          name="search"
          placeholder="Что Вы ищите?"
          styles="bg-white"
          Icon={() => <SearchIcon color="#8C929D" />}
        />

        <Result />
      </div>
    </TransitionModal>
  );
}
