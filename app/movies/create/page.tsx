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
    <main className="container mx-auto z-10">
      <header className="flex justify-between items-center my-28">
        <h1 className="heading2">Create a new movie</h1>
      </header>
      <div className="flex gap-20 w-1/2">
        <div className="w-full">
          <FormFileInputBox
            height="300px"
            control={control}
            name="poster"
            placeholder="Drop an image here"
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
