import Image from "next/image";

export default function AboutTeam() {
  return (
    <section className="max-w-[1320px] mx-auto mt-[80px]">
      <h2 className="text-center text-[var(--color-red)] text-[28px] font-medium mb-12">
        КОМАНДА
      </h2>

      <div className="grid grid-cols-2 gap-8 items-center">
        <p className="text-[var(--color-black)]">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry&apos;s standard dummy text
          ever since the 1500s, when an unknown printer took a galley of type
          and scrambled it to make a type specimen book. It has survived not
          only five centuries, but also the leap into electronic typesetting,
          remaining essentially unchanged. It was popularised in the 1960s with
          the release of Letraset sheets containing Lorem Ipsum passages, and
          more recently with desktop publishing software like Aldus PageMaker
          including versions of Lorem Ipsum.
        </p>

        <div className="flex gap-4">
          <div className="flex flex-col gap-4">
            <Image
              src="/about-us.png"
              alt="Команда"
              width={300}
              height={200}
              className="rounded-lg object-cover"
            />
            <Image
              src="/about-us.png"
              alt="Команда"
              width={300}
              height={200}
              className="rounded-lg object-cover"
            />
          </div>
          <div className="flex flex-col gap-4 mt-8">
            <Image
              src="/about-us.png"
              alt="Команда"
              width={300}
              height={200}
              className="rounded-lg object-cover"
            />
            <Image
              src="/about-us.png"
              alt="Команда"
              width={300}
              height={200}
              className="rounded-lg object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
