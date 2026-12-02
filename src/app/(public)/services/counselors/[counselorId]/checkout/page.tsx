"use client";
import { grotesk, inter } from "@/components/fonts/fonts";
import { format } from "date-fns";
import { AlertCircleIcon, Plus, XIcon } from "lucide-react";
import { useFileUpload } from "@/hooks/use-file-upload";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Minus } from "lucide-react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { getImagePath } from "@/lib/getImagePath";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  AppointmentFormValues,
  appointmentSchema,
} from "@/schemas/appointment.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Gender, SessionApproach, SessionType } from "@/types";
import { useForm } from "react-hook-form";
import ApplyCoupon from "@/components/ApplyCoupon";
import axios from "@/lib/axios";
import { apiRoutes } from "@/lib/route";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";
import { useEffect } from "react";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/components/providers/authContext";

const CheckoutPage = () => {
  const searchParams = useSearchParams();
  const { counselorId } = useParams();
  const {
    auth: { isAuthenticated },
    loading,
  } = useAuth();

  const time = searchParams.get("time");
  const price = searchParams.get("price");
  const approach = searchParams.get("approach");
  const date = searchParams.get("date");
  const counsellorParam = searchParams.get("counsellor");
  const counsellor = counsellorParam ? JSON.parse(counsellorParam) : null;
  const serviceParam = searchParams.get("service");
  const service = serviceParam ? JSON.parse(serviceParam) : null;

  const maxSizeMB = 5;
  const maxSize = maxSizeMB * 1024 * 1024; // 5MB default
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
    },
  ] = useFileUpload({
    accept: "image/*",
    maxSize,
  });

  const previewUrl = files[0]?.preview || null;

  const form = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      name: "",
      age: "",
      gender: undefined,
      email: "",
      phone: "",
      address: "",
      profession: "",
      institution: "",
      service_id: (counselorId as string) || "",
      counselling_type_id: service?.id || "",
      coupon_id: undefined,
      session_type: SessionType.ONLINE,
      issues: [],
      session_approach: (approach as SessionApproach) || "",
      appointment_date: date || "",
      appointment_time: time || "",
      appointment_price: price || "",
      corporate_coverage: false,
      coverage_file: undefined,
      promo_code: "",
    },
  });

  const onSubmit = async (values: AppointmentFormValues) => {
    delete values.promo_code;
    try {
      const formData = new FormData();

      Object.entries(values).forEach(([key, value]) => {
        if (value === undefined || value === null) return;

        // FILE
        if (value instanceof File) {
          formData.append(key, value);
          return;
        }

        // ARRAY (e.g. issues)
        if (Array.isArray(value)) {
          value.forEach((item) => {
            formData.append(`${key}[]`, String(item));
          });
          return;
        }

        // BOOLEAN
        if (typeof value === "boolean") {
          formData.append(key, value ? "true" : "false");
          return;
        }

        // NUMBER / STRING / ENUM
        formData.append(key, String(value));
      });

      // SUBMIT
      const res = await axios.post(
        apiRoutes.appointment.createAppointment,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      const data = await res.data;

      if (!values?.coverage_file && !values?.corporate_coverage) {
        const epsUrl = await axios.post(`${apiRoutes.eps.initialize}`, {
          totalAmount: +values.appointment_price,
          customerName: values.name,
          customerEmail: values.email,
          customerPhone: values.phone,
          customerAddress: values.address,
          successUrl: `${process.env.NEXT_PUBLIC_API_BASE_URL}${apiRoutes.eps.callback}/${data.data.id}?type=appointment`,
          failUrl: `${process.env.NEXT_PUBLIC_API_BASE_URL}${apiRoutes.eps.callback}/${data.data.id}?type=appointment`,
          cancelUrl: `${process.env.NEXT_PUBLIC_API_BASE_URL}${apiRoutes.eps.callback}/${data.data.id}?type=appointment`,
        });
        const epsUrlData = await epsUrl.data;
        window.location.href = epsUrlData?.data?.RedirectURL;
      } else {
        toast.success(data?.message || "Appointment Booked Successfully");
        form.reset();
        removeFile(files[0].id);
      }
    } catch (error: any) {
      toast.error(
        error?.data?.message || error?.message || "Something went wrong",
      );
    }
  };

  useEffect(() => {
    if (files.length > 0) {
      form.setValue("coverage_file", files?.[0].file as File, {
        shouldDirty: true,
        shouldValidate: true,
      });
      form.clearErrors("coverage_file");
      form.setValue("corporate_coverage", true, {
        shouldDirty: true,
        shouldValidate: true,
      });
    } else {
      form.setValue("coverage_file", undefined);
      form.setValue("corporate_coverage", false);
    }
  }, [files, form]);

  return (
    <section className="px-3 py-36 md:px-30">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col md:flex-row max-w-4xl gap-10 mx-auto"
        >
          {/* left */}
          <div>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink className="hover:text-green-400" asChild>
                    <Link href="/services">1. service</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator>
                  <Minus />
                </BreadcrumbSeparator>
                <BreadcrumbItem>
                  <BreadcrumbLink
                    className="text-muted-foreground hover:text-green-400"
                    asChild
                  >
                    <Link href="/services/counselors">2. counselor</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator>
                  <Minus />
                </BreadcrumbSeparator>
                <BreadcrumbItem>
                  <BreadcrumbPage className=" text-[#22915C]">
                    3. Payment & Confirm
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <h1
              className={`${grotesk.className} mt-12 text-5xl font-semibold text-[#01292D]`}
            >
              Confirm your appointment
            </h1>
            <div className="mt-12 space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Name for Appointment
                      <span className="text-green-600">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Kariz Reza" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Age */}
              <FormField
                control={form.control}
                name="age"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Age<span className="text-green-600">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="28" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Gender */}
              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Gender<span className="text-green-600">*</span>
                    </FormLabel>

                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger className="w-full capitalize">
                          <SelectValue placeholder="Select one" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.values(Gender).map((gender) => (
                          <SelectItem
                            key={gender}
                            value={gender}
                            className="capitalize"
                          >
                            {gender}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Email */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Email<span className="text-green-600">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="karimr346@gmail.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Phone */}
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Phone<span className="text-green-600">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="+8801726xxxxxxx" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Address */}
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Address</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="House: 45, Road: #7, Sector: 6/B, Uttara, Dhaka"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Profession */}
              <FormField
                control={form.control}
                name="profession"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Profession<span className="text-green-600">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Service Holder" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Institution */}
              <FormField
                control={form.control}
                name="institution"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Institution<span className="text-green-600">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="XYZ Corporation" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="issues"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Issues <span className="text-green-600">*</span>
                    </FormLabel>

                    <FormControl>
                      <Textarea
                        placeholder="Write issues separated by commas"
                        value={field.value?.join(", ") || ""}
                        onChange={(e) => {
                          const value = e.target.value;

                          const issuesArray = value
                            .split(",")
                            .map((item) => item.trim())
                            .filter(Boolean);

                          field.onChange(issuesArray);
                        }}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
          {/* right */}
          <div className="mt-7 md:mt-43 mx-auto w-full max-w-sm md:max-w-xs">
            <Label className="text-gray-600 mb-1">Service Name</Label>
            <Input
              disabled
              value={service?.name}
              className="disabled:opacity-100"
            />

            {/* approach */}
            <div
              className={`${inter.className} text-sm font-medium flex justify-between mt-5`}
            >
              <p
                className={cn(
                  form.formState.errors?.session_approach && "text-red-600",
                )}
              >
                Approach
              </p>
              <p>{approach}</p>
              {form.formState.errors.session_approach && (
                <p className="text-red-600">Required</p>
              )}
            </div>
            {/* date */}
            <div
              className={`${inter.className} text-sm font-medium flex justify-between my-5`}
            >
              <p>Date</p>
              <p>
                {date
                  ? format(new Date(date), "yyyy-MM-dd")
                  : "No date selected"}
              </p>
            </div>
            {/* Time slot */}
            <div
              className={`${inter.className} text-sm font-medium flex justify-between`}
            >
              <p>Time-Slot</p>
              <p>{time}</p>
            </div>
            {/* counselor card */}
            <Label className="text-gray-600 mb-4 mt-7">Counselor</Label>
            <div className="flex  full items-center bg-[#FBFCFD] p-1 pr-2 mb-5 border-1 rounded-md">
              {/* avatar img name */}
              <div className="flex items-center w-9/12 gap-2">
                <div className="h-12 w-12 relative">
                  <Image
                    fill
                    src={getImagePath(counsellor?.avatar)}
                    alt={`Photo of ${counsellor?.name}`}
                  />
                </div>
                <div className="text-xs">
                  <p className="font-semibold">{counsellor?.name}</p>
                  <p className="font-light">Child Specialist</p>
                </div>
              </div>
              {/* right */}
              <div className="w-3/12">
                <Link
                  className="underline text-[#2BB673] text-sm"
                  href={`/services/counselors?type=${service?.id}`}
                >
                  change
                </Link>
              </div>
            </div>

            <Label htmlFor="fee" className="mb-1.5">
              Fee per session
            </Label>
            <Input
              disabled
              value={price as string}
              type="fee"
              id="fee"
              className="disabled:opacity-100 mb-5"
              placeholder="BDT 2000"
            />

            <ApplyCoupon form={form} basePrice={+(price || 0)} />

            {isAuthenticated ? (
              <Button
                disabled={
                  form.formState.isSubmitting ||
                  !form.formState.isDirty ||
                  loading
                }
                type="submit"
                className="bg-[#2BB673] w-full rounded-full my-8"
              >
                Pay Now: {form.watch("appointment_price")} BDT
              </Button>
            ) : (
              <Link
                href="/login"
                className={cn(
                  buttonVariants({
                    variant: "default",
                    className: "bg-[#2BB673] w-full rounded-full my-8",
                  }),
                )}
              >
                Login to proceed
              </Link>
            )}

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  className="bg-[#2BB673] w-full rounded-full"
                >
                  Proceed With Corporate Coverage
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="flex flex-col gap-2">
                  <div className="relative">
                    <p className="pb-4">
                      Upload Coverage file
                      <span className="text-green-600">*</span>
                    </p>
                    {/* Drop area */}
                    <div
                      role="button"
                      onClick={openFileDialog}
                      onDragEnter={handleDragEnter}
                      onDragLeave={handleDragLeave}
                      onDragOver={handleDragOver}
                      onDrop={handleDrop}
                      data-dragging={isDragging || undefined}
                      className="relative flex min-h-42 flex-col items-center justify-center overflow-hidden rounded-xl outline-2 outline-offset-2 outline-dashed border-input p-4 transition-colors hover:bg-accent/50 has-disabled:pointer-events-none has-disabled:opacity-50 has-[img]:border-none has-[input:focus]:border-ring has-[input:focus]:ring-[3px] has-[input:focus]:ring-ring/50 data-[dragging=true]:bg-accent/50"
                    >
                      <input
                        {...getInputProps()}
                        className="sr-only"
                        aria-label="Upload file"
                      />
                      {previewUrl ? (
                        <div className="absolute inset-0">
                          <Image
                            width={18}
                            height={18}
                            src={previewUrl}
                            alt={files[0]?.file?.name || "Uploaded image"}
                            className="size-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center px-4 py-3 text-center">
                          <div
                            className="mb-2 flex size-11 shrink-0 items-center justify-center rounded-full border bg-background"
                            aria-hidden="true"
                          >
                            <Plus className="size-4 bg-[#EAF8F1] text-[#2BB673] " />
                          </div>
                          <p className="mb-1.5 text-[#6B7280] text-sm font-normal">
                            Tap here to upload
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Max size: {maxSizeMB}MB
                          </p>
                        </div>
                      )}
                    </div>
                    {previewUrl && (
                      <div className="absolute top-0 right-0">
                        <button
                          type="button"
                          className="z-50 flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-[color,box-shadow] outline-none hover:bg-black/80 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                          onClick={() => removeFile(files[0]?.id)}
                          aria-label="Remove image"
                        >
                          <XIcon className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>

                  {errors.length > 0 && (
                    <div
                      className="flex items-center gap-1 text-xs text-destructive"
                      role="alert"
                    >
                      <AlertCircleIcon className="size-3 shrink-0" />
                      <span>{errors[0]}</span>
                    </div>
                  )}

                  {isAuthenticated ? (
                    <Button
                      disabled={
                        form.formState.isSubmitting ||
                        !form.formState.isDirty ||
                        !form.watch("coverage_file") ||
                        loading
                      }
                      className="bg-[#2BB673] w-full rounded-full mt-2"
                      onClick={form.handleSubmit(onSubmit)}
                    >
                      Proceed
                    </Button>
                  ) : (
                    <Link
                      className={cn(
                        buttonVariants({
                          className: "bg-[#2BB673] w-full rounded-full mt-2",
                          variant: "default",
                        }),
                      )}
                      href="/login"
                    >
                      Login to proceed
                    </Link>
                  )}
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </form>
      </Form>
    </section>
  );
};

export default CheckoutPage;
