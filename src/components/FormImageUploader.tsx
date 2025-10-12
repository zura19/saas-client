/* eslint-disable @typescript-eslint/no-explicit-any */

import type { ChangeEvent } from "react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { UploadCloud } from "lucide-react";
import { Button } from "./ui/button";

interface props {
  name: string;
  placeholder?: string;
  field: any;
  type: string;
  inputClassName?: string;
}

export default function FormImageUploader({
  name,
  placeholder,
  type,
  inputClassName,
  field,
}: props) {
  return (
    <div>
      <Input
        id={name}
        type={type}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          // @ts-expect-error file
          field.onChange(e.target.files[0])
        }
        accept="image/*"
        className={` ${inputClassName}`}
        placeholder={placeholder}
        hidden
      />
      {!field.value ? (
        <Button asChild className="w-full">
          <Label htmlFor={name}>
            <UploadCloud className="mr-2 size-5" />
            Upload
          </Label>
        </Button>
      ) : (
        <div className="flex items-center gap-2">
          <div className="mt-2 flex items-center gap-2 bg-red-500">
            <img
              src={URL.createObjectURL(field.value)}
              alt="Preview"
              className="object-cover h-10 w-10 rounded-full"
            />
          </div>
          <Button variant={"link"} onClick={() => field.onChange(undefined)}>
            Remove
          </Button>
        </div>
      )}
    </div>
  );
}
