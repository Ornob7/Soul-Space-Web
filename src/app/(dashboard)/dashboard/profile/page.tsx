"use client";

import { useEffect, useState } from "react";
import { Camera, Upload, User } from "lucide-react";
import { useAuth } from "@/components/providers/authContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { IProfile, profileSchema } from "@/schemas/profile.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { IAPIResponse } from "@/types";
import { apiRoutes } from "@/lib/route";
import { getImagePath } from "@/lib/getImagePath";
import Loader from "@/components/Loader";

export default function ProfilePage() {
  const {
    auth: { user, isAuthenticated },
    loading,
  } = useAuth();

  const form = useForm<IProfile>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      first_name: user?.profile?.name?.split(" ")[0],
      last_name: user?.profile?.name?.split(" ")[1],
      bio: user?.profile?.bio ?? "",
      gender: user?.profile?.gender,
      number: user?.profile?.number || "",
      date_of_birth: user?.profile?.date_of_birth,
      address: user?.profile?.address || "",
      cover_image: user?.profile?.cover_image,
      avatar: user?.profile?.avatar,
    },
  });

  const [profileImageFile, setProfileImageFile] = useState<File | null>(null);
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);

  // inside ProfilePage component
  useEffect(() => {
    if (user) {
      form.reset({
        first_name: user.profile?.name?.split(" ")[0] ?? "",
        last_name: user.profile?.name?.split(" ")[1] ?? "",
        bio: user.profile?.bio ?? "",
        gender: user.profile?.gender ?? "",
        number: user.profile?.number ?? "",
        date_of_birth: user.profile?.date_of_birth ?? "",
        address: user.profile?.address ?? "",
        cover_image: user.profile?.cover_image ?? "",
        avatar: user.profile?.avatar ?? "",
      });
    }
  }, [user, form]);

  async function onSubmit(values: IProfile) {
    try {
      const formData = new FormData();

      // Append basic fields
      formData.append("first_name", values?.first_name ?? "");
      formData.append("last_name", values?.last_name ?? "");
      formData.append("bio", values?.bio ?? "");
      formData.append("gender", values?.gender ?? "");
      formData.append("number", values?.number ?? "");
      formData.append("date_of_birth", values?.date_of_birth ?? "");
      formData.append("address", values?.address ?? "");

      // Append files only if they exist
      if (profileImageFile) formData.append("avatar", profileImageFile);
      if (coverImageFile) formData.append("cover_image", coverImageFile);

      // Send API request
      const res = await api.patch<IAPIResponse<IProfile>>(
        apiRoutes.auth.updateMyProfile,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );

      // Handle response
      if (res.data.success) {
        toast.success(res.data.message);
        // Optionally update local state or form values
      } else {
        toast.error(res.data.message || "Failed to update profile");
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  }

  if (loading) return <Loader />;

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <div className="text-gray-400 mb-4">🔒</div>
            <h3 className="text-lg font-medium mb-2">
              Authentication Required
            </h3>
            <p className="text-gray-600 mb-4">
              Please log in to edit your profile.
            </p>
            <Button asChild>
              <a href="/login">Go to Login</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      {/* Profile Edit Form */}
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {/* Left Column - Images */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Image Card */}
            <FormField
              control={form.control}
              name="avatar"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Profile Image</FormLabel>
                  <Card>
                    <CardContent>
                      <div className="relative flex flex-col items-center">
                        {/* Avatar Preview */}
                        <div className="w-48 h-48 relative rounded-full border-4 border-white overflow-hidden bg-gray-100 shadow-lg">
                          {field.value ? (
                            <Image
                              fill
                              src={
                                field?.value?.startsWith("uploads/")
                                  ? getImagePath(field.value)
                                  : field.value
                              }
                              alt="Profile"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="flex items-center justify-center h-full text-gray-400">
                              <User className="h-20 w-20" />
                            </div>
                          )}
                        </div>

                        {/* File Input */}
                        <label className="mt-4 cursor-pointer">
                          <input
                            type="file"
                            name="avatar"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  field.onChange(reader.result as string); // update RHF value
                                  setProfileImageFile(file); // optional local state
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                          <Button
                            variant="outline"
                            onClick={() => {
                              const input = document.querySelector(
                                'input[name="avatar"]',
                              ) as HTMLInputElement;
                              input.click();
                            }}
                            type="button"
                            className="flex items-center gap-2"
                          >
                            <Camera className="h-4 w-4" />
                            {profileImageFile ? "Change Image" : "Upload Image"}
                          </Button>
                        </label>
                      </div>
                    </CardContent>
                  </Card>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Cover Image Card */}
            <FormField
              control={form.control}
              name="cover_image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cover Image</FormLabel>
                  <Card>
                    <CardContent>
                      <div
                        className="relative group h-40"
                        onClick={() => {
                          const input = document.querySelector(
                            'input[name="cover_image"]',
                          ) as HTMLInputElement;
                          input.click();
                        }}
                      >
                        {/* Preview */}
                        <div className="w-full h-full relative rounded-lg overflow-hidden bg-gray-100">
                          {field.value ? (
                            <Image
                              fill
                              src={
                                field?.value?.startsWith("uploads/")
                                  ? getImagePath(field.value)
                                  : field.value
                              }
                              alt="Cover"
                              className="w-full h-full object-cover absolute inset-0 z-10"
                            />
                          ) : (
                            <div className="flex items-center justify-center h-full text-gray-400">
                              <Upload className="h-12 w-12" />
                            </div>
                          )}
                        </div>

                        {/* File Input */}
                        <input
                          type="file"
                          name="cover_image"
                          accept="image/*"
                          className="hidden opacity-0"
                          hidden
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                // update RHF value
                                field.onChange(reader.result as string);
                                setCoverImageFile(file); // optional: local state
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                        {(user?.profile?.cover_image || coverImageFile) && (
                          <div className="inset-0 flex items-center justify-center absolute opacity-0 group-hover:z-20 group-hover:opacity-100 transition-opacity">
                            <Button
                              onClick={() => {
                                const input = document.querySelector(
                                  'input[name="cover_image"]',
                                ) as HTMLInputElement;
                                input.click();
                              }}
                              variant="secondary"
                              type="button"
                            >
                              <Upload className="mr-2 h-4 w-4" />
                              Upload Cover
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Edit Profile</CardTitle>
                <CardDescription>
                  Update your personal information
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Basic Information */}
                  <div>
                    <h3 className="text-lg font-medium mb-4">
                      Basic Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="first_name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                placeholder="Enter your first name"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="last_name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                placeholder="Enter your last name"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          disabled
                          value={user?.email}
                          className="bg-gray-50"
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="number"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                placeholder="Enter your number"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="gender"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Gender</FormLabel>
                            <FormControl>
                              <Select
                                defaultValue={user?.profile?.gender}
                                onValueChange={field.onChange}
                                value={field.value} // important to bind value
                              >
                                <SelectTrigger className="w-full">
                                  <SelectValue placeholder="Select gender" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="male">Male</SelectItem>
                                  <SelectItem value="female">Female</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="date_of_birth"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Date of Birth</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                type="date"
                                placeholder="Enter your number"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <Separator />

                  {/* Address */}
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Address</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            rows={8}
                            className="h-28"
                            placeholder="Write your address"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="bio"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>About Yourself</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            rows={8}
                            className="h-28"
                            placeholder="Tell us about yourself"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Save Button */}
                  <div className="flex justify-end pt-4">
                    <Button
                      disabled={
                        form.formState.isSubmitting || !form.formState.isDirty
                      }
                      className="flex items-center gap-2"
                    >
                      {form.formState.isSubmitting ? "Saving..." : "Save"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </form>
      </Form>
    </div>
  );
}
