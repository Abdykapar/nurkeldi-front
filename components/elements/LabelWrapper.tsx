import React from "react";

export default function LabelWrapper({ label, children }: { label: string; children: React.ReactElement }) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="font-medium">{label}</div>
      {children}
    </div>
  );
}
