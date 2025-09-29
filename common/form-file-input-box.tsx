import React from "react";
import { AiFillCloseCircle } from "react-icons/ai";
import { BsCloudUploadFill, BsFileEarmarkPdfFill } from "react-icons/bs";
import { GoDownload } from "react-icons/go";
// import { downloadFile } from "@/lib/utils";
import { MdOutlineFileDownload } from "react-icons/md";

import { Control, Controller, FieldValues, Path } from "react-hook-form";

type FormInputProps<T extends FieldValues = FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  placeholder?: string;
  type?: string;
  height?: string;
  isMultiple?: boolean;
  accept?: string;
};

function FormFileInputBox<T extends FieldValues = FieldValues>({
  name,
  placeholder,
  control,
  height = "200px",
  isMultiple = false,
  accept = "image/*",
}: FormInputProps<T>) {
  const handleDrop = function (
    e: React.DragEvent<HTMLLabelElement>,
    onChange: (file: File | null) => void
  ) {
    e.preventDefault();
    e.stopPropagation();

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onChange(e.dataTransfer?.files?.[0]);
    }
  };

  const handleDrag = function (e: React.DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    e.stopPropagation();
  };

  const clearSrc = () => {
    const input = document.getElementById(name) as HTMLInputElement | null;
    if (input) {
      input.value = "";
    }
  };

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value } }) => (
        <div className="space-y-2 w-full">
          <div className="relative">
            {value ? (
              <span
                role="button"
                style={{ top: "2px", right: "2px", zIndex: 2 }}
                className="absolute z-10 text-neutral-500"
                onClick={() => {
                  clearSrc();
                  onChange(null);
                }}
              >
                <AiFillCloseCircle size={25} />
              </span>
            ) : null}

            <label
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={(e) => handleDrop(e, onChange)}
              role="button"
              htmlFor={name}
              style={{ height: height }}
              className={`relative   ${
                value ? "bg-neutral-200 border border-neutral-300" : ""
              } flex justify-center items-center rounded-[10px] border-dashed border-2 bg-input`}
            >
              <input
                id={name}
                multiple={isMultiple}
                type="file"
                className="hidden"
                onChange={(e) => {
                  onChange(e.target.files?.[0]);
                }}
                accept={accept}
              />
              <div className="text-white">
                <div className="flex justify-center items-center">
                  {value ? (
                    accept?.includes("image") ? (
                      <MdOutlineFileDownload size={30} />
                    ) : (
                      <BsFileEarmarkPdfFill size={30} />
                    ) // show image preview
                  ) : (
                    <GoDownload size={24} />
                  )}
                </div>
                {value ? (
                  <p className="mt-2 font-semibold text-base">{value?.name}</p>
                ) : (
                  <p className="mt-2  text-center">{placeholder}</p>
                )}
              </div>
            </label>
            {/* {value?.Location && (
              <span
                onClick={() => downloadFile(value?.Location, name + ".pdf")}
                className="mt-1 inline-flex hover:bg-neutral-50 justify-start items-center text-sm gap-1 cursor-pointer border px-2 py-1 rounded"
              >
                <GoDownload size={16} />
                <span className="fs-6 ">download</span>
              </span>
            )} */}
          </div>
        </div>
      )}
    />
  );
}

export default FormFileInputBox;
