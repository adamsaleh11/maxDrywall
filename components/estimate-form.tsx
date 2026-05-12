"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const estimateSchema = z.object({
  name: z.string().min(2, "Enter your name."),
  phone: z.string().min(7, "Enter a phone number."),
  email: z.string().email("Enter a valid email.").or(z.literal("")),
  service: z.string().min(1),
  details: z.string().optional(),
});

type EstimateFormValues = z.infer<typeof estimateSchema>;

const services = [
  "Basement finishing",
  "Drywall and taping",
  "Painting",
  "Kitchen or bathroom renovation",
  "Repair or touch-up",
  "Commercial project",
];

export function EstimateForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<EstimateFormValues>({
    resolver: zodResolver(estimateSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      service: "Basement finishing",
      details: "",
    },
  });

  function onSubmit(_values: EstimateFormValues) {
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-md border border-sky-300/30 bg-white/10 p-6">
        <h3 className="font-heading text-2xl font-bold text-white">Thanks for the details.</h3>
        <p className="mt-3 leading-8 text-slate-300">
          This form is ready for a Vercel form or email integration. For the live version
          today, call Max Drywall directly at 613-879-6332 for the fastest estimate.
        </p>
        <Button asChild className="mt-5">
          <a href="tel:6138796332">Call 613-879-6332</a>
        </Button>
      </div>
    );
  }

  return (
    <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-2">
        <Label htmlFor="name" className="text-slate-100">
          Name
        </Label>
        <Input id="name" autoComplete="name" className="border-white/15 bg-white/10 text-white focus-visible:border-sky-300" {...register("name")} />
        {errors.name ? <p className="text-sm font-semibold text-sky-200">{errors.name.message}</p> : null}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="phone" className="text-slate-100">
          Phone
        </Label>
        <Input id="phone" type="tel" autoComplete="tel" className="border-white/15 bg-white/10 text-white focus-visible:border-sky-300" {...register("phone")} />
        {errors.phone ? <p className="text-sm font-semibold text-sky-200">{errors.phone.message}</p> : null}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email" className="text-slate-100">
          Email
        </Label>
        <Input id="email" type="email" autoComplete="email" className="border-white/15 bg-white/10 text-white focus-visible:border-sky-300" {...register("email")} />
        {errors.email ? <p className="text-sm font-semibold text-sky-200">{errors.email.message}</p> : null}
      </div>
      <div className="grid gap-2">
        <Label className="text-slate-100">Service needed</Label>
        <Select value={watch("service")} onValueChange={(value) => setValue("service", value, { shouldValidate: true })}>
          <SelectTrigger className="border-white/15 bg-white/10 text-white focus-visible:border-sky-300">
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>
          <SelectContent>
            {services.map((service) => (
              <SelectItem key={service} value={service}>
                {service}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="details" className="text-slate-100">
          Project details
        </Label>
        <Textarea id="details" className="border-white/15 bg-white/10 text-white focus-visible:border-sky-300" {...register("details")} />
      </div>
      <Button type="submit" size="lg" className="sm:col-span-2">
        <span>Request Free Estimate</span>
        <ArrowRight aria-hidden="true" />
      </Button>
    </form>
  );
}
