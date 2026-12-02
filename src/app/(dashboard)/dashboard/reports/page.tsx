"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { AlertCircleIcon, Plus, XIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

import { useFileUpload } from "@/hooks/use-file-upload";
import { ReportFormValues, reportSchema } from "@/schemas/report.schema";
import { api } from "@/lib/api";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse, IReport } from "@/types";
import toast from "react-hot-toast";

const ReportPage = () => {
  const maxSizeMB = 5;
  const maxSize = maxSizeMB * 1024 * 1024;

  const form = useForm<ReportFormValues>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      content: "",
      media: undefined,
    },
  });

  const [
    { files, isDragging, errors },
    {
      handleDragEnter,
      handleDragLeave,
      handleDragOver,
      handleDrop,
      openFileDialog,
      removeFile,
      getInputProps,
      clearFiles,
    },
  ] = useFileUpload({
    accept: "image/*",
    maxSize,
  });

  const previewUrl = files[0]?.preview || null;

  // Sync uploaded file with react-hook-form
  useEffect(() => {
    if (files[0]?.file) {
      form.setValue("media", files[0].file, { shouldValidate: true });
    } else {
      form.setValue("media", undefined);
    }
  }, [files, form]);

  const onSubmit = async (data: ReportFormValues) => {
    try {
      const formData = new FormData();
      formData.append("content", data.content);
      if (data.media) {
        formData.append("media", data.media);
      }
      const res = await api
        .post<IAPIResponse<IReport>>(apiRoutes.report.createReport, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })
        .then((res) => res.data);
      if (res.success) {
        form.reset();
        toast.success(res.message);
        clearFiles();
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong");
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <h1 className="text-gray-800 dark:text-gray-400 text-xl font-semibold">
          Write down your reporting content
        </h1>

        <div className="flex w-full gap-4 mt-3.5">
          {/* Textarea */}

          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem className="w-8/12">
                <FormControl>
                  <Textarea
                    {...field}
                    className="h-[200px] bg-[#E8F2EF]"
                    placeholder="Write up here."
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* File Upload */}
          <div className="flex flex-col gap-2 w-4/12">
            <div className="relative">
              <div
                role="button"
                onClick={openFileDialog}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                data-dragging={isDragging || undefined}
                className="relative flex h-[197px] flex-col items-center justify-center overflow-hidden rounded-md outline-2 outline-offset-2 outline-dashed border-input p-4 transition-colors hover:bg-accent/50 data-[dragging=true]:bg-accent/50"
              >
                <input {...getInputProps()} className="sr-only" />

                {previewUrl ? (
                  <Image
                    src={previewUrl}
                    alt="Uploaded image"
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center flex-col">
                    <div className="mb-2 flex size-11 items-center justify-center rounded-full border">
                      <Plus className="size-4 text-[#2BB673]" />
                    </div>
                    <p className="text-sm text-gray-500">Tap here to upload</p>
                    <p className="text-xs text-muted-foreground">
                      Max size: {maxSizeMB}MB
                    </p>
                  </div>
                )}
              </div>

              {previewUrl && (
                <button
                  type="button"
                  onClick={() => removeFile(files[0]?.id)}
                  className="absolute top-4 right-4 flex size-8 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
                >
                  <XIcon className="size-4" />
                </button>
              )}
            </div>

            {(errors.length > 0 || form.formState.errors.media) && (
              <div className="flex items-center gap-1 text-xs text-destructive">
                <AlertCircleIcon className="size-3" />
                Failed to upload
              </div>
            )}
          </div>
        </div>

        <Button
          disabled={form.formState.isSubmitting}
          type="submit"
          className="bg-[#2BB673] mt-10 w-42 rounded-md"
        >
          {form.formState.isSubmitting ? <>Sending...</> : "Send Report"}
        </Button>
      </form>
    </Form>
  );
};

export default ReportPage;
