import React from "react";

function Button({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      className={`bg-primary body-base text-white rounded-[10px] py-4 px-6 text-center ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
