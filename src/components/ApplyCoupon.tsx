import React, { useState } from "react";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useMutation } from "@tanstack/react-query";
import { apiRoutes } from "@/lib/route";
import axios from "@/lib/axios";

type Props = {
  form: any;
  basePrice: number;
};
function ApplyCoupon({ form, basePrice }: Props) {
  const [discountPrice, setDiscountPrice] = useState(0);
  const applyCouponMutation = useMutation({
    mutationFn: async ({ code, price }: { code: string; price: number }) => {
      const res = await axios.post(apiRoutes.coupon.applyCoupon + `/${code}`, {
        price,
      });
      const data = await res.data;
      return data?.data;
    },
    onSuccess: (data) => {
      form.setValue("coupon_id", data.coupon_id);
      form.setValue("appointment_price", String(data.finalPrice));
      setDiscountPrice(data.discountAmount);
      form.clearErrors("promo_code");
    },
    onError: (error: any) => {
      form.setError("promo_code", {
        message: error.data?.message,
      });
      setDiscountPrice(0);
    },
  });

  const handleApplyCoupon = () => {
    const code = form.getValues("promo_code");

    if (!code) {
      form.setError("promo_code", {
        message: "Please enter a promo code",
      });
      return;
    }

    applyCouponMutation.mutate({ code, price: basePrice });
  };

  const handleRemoveCoupon = () => {
    form.setValue("promo_code", "");
    form.setValue("coupon_id", undefined);
    form.setValue("appointment_price", String(basePrice));
    setDiscountPrice(0);
    applyCouponMutation.reset();
  };

  return (
    <div>
      <FormField
        control={form.control}
        name="promo_code"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Promo Code</FormLabel>
            <FormControl>
              <div className="flex items-center gap-2">
                <Input placeholder="32FX7843G" {...field} />
                <Button
                  type="button"
                  className="bg-[#023439] h-11"
                  disabled={
                    applyCouponMutation.isPending ||
                    form.watch("promo_code")?.trim() === ""
                  }
                  onClick={handleApplyCoupon}
                >
                  {applyCouponMutation.isPending ? "Applying..." : "Apply"}
                </Button>
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* REMOVE COUPON */}
      {form.watch("coupon_id") && (
        <div className="flex items-center justify-between">
          <p className="text-primary text-xs">
            Discount Price: {discountPrice}
          </p>
          <Button
            type="button"
            variant="destructive"
            className="mt-3 text-red-500 bg-transparent hover:bg-transparent"
            onClick={handleRemoveCoupon}
          >
            x
          </Button>
        </div>
      )}
    </div>
  );
}

export default ApplyCoupon;
