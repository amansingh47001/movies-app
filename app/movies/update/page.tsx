"use client";
import React from "react";
import FormInput from "@/common/form-input";
import { MovieInput, movieValidationSchema } from "@/validations/movie";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Button from "@/common/button";
import FormFileInputBox from "@/common/form-file-input-box";

function page() {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<MovieInput>({
    mode: "onTouched",
    resolver: zodResolver(movieValidationSchema),
    defaultValues: {
      title: "",
      year: "",
      poster: null,
    },
  });
  return (
    <main className="container px-6 mx-auto z-10">
      <header className="flex justify-between items-center my-28">
        <h1 className="heading2">Edit</h1>
      </header>
      <div className="flex flex-col md:flex-row gap-20  md:w-full">
        <div className="w-full">
          <FormFileInputBox
            height="300px"
            control={control}
            name="poster"
            placeholder="Drop other image here"
          />
        </div>
        <div className="w-full flex flex-col gap-6">
          <FormInput
            control={control}
            name="title"
            placeholder="Title"
            minLength={40}
          />
          <FormInput
            control={control}
            name="year"
            placeholder="Year"
            minLength={4}
          />
          <div className="flex gap-4 items-center">
            <Button className="border border-white bg-transparent">
              Cancel
            </Button>
            <Button>Submit</Button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default page;
