"use client";
import FormInput from "@/common/form-input";
import { LoginInput, loginValidationSchema } from "@/validations/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Button from "@/common/button";
import Image from "next/image";

export default function Home() {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    mode: "onTouched",
    resolver: zodResolver(loginValidationSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  return (
    <main className="flex h-screen justify-center items-center">
      <div className="w-[300] text-center">
        <h1 className="heading1">Sign in</h1>
        <div className="flex flex-col gap-6 mt-10">
          <FormInput control={control} name="email" placeholder="Email" />
          <FormInput
            control={control}
            name="password"
            placeholder="Password"
            type="password"
          />
          <label className="body-sm flex justify-center items-center gap-2">
            <input type="checkbox" className="size-4.5 flex-none" />
            Remember me
          </label>
          <Button className="w-full">Sign in</Button>
        </div>
      </div>
      <div className="absolute bottom-0 w-full h-[100px] -z-10">
        <Image
          src="/wave.svg"
          alt="Login Background"
          layout="fill"
          objectFit="cover"
          className="absolute h-full w-full overflow-visible -z-10"
        />
      </div>
    </main>
  );
}
