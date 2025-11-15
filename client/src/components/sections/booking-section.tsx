import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertBookingSchema } from "@shared/schema";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { CalendarIcon, Check } from "lucide-react";
import { format } from "date-fns";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const bookingFormSchema = insertBookingSchema.extend({
  appointmentDate: z.date({
    required_error: "Please select a date for your appointment",
  }),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
];

const services = [
  { id: "1", name: "Classic Manicure - $35" },
  { id: "2", name: "French Manicure - $45" },
  { id: "3", name: "Gel Nail Art - $75" },
  { id: "4", name: "Luxury Pedicure - $65" },
  { id: "5", name: "Ombré Nails - $65" },
  { id: "6", name: "Chrome Finish - $55" },
  { id: "exp-1", name: "Ultimate Spa Experience - $185" },
  { id: "exp-2", name: "Bridal Beauty Package - $155" },
  { id: "exp-3", name: "Crystal Artistry - $125" },
];

export function BookingSection() {
  const [showCalendar, setShowCalendar] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const { toast } = useToast();

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      clientName: "",
      clientEmail: "",
      clientPhone: "",
      notes: "",
    },
  });

  const createBookingMutation = useMutation({
    mutationFn: async (data: BookingFormValues) => {
      if (!(data.appointmentDate instanceof Date)) {
        throw new Error("Invalid date format");
      }
      const bookingData = {
        serviceId: data.serviceId,
        appointmentTime: data.appointmentTime,
        appointmentDate: data.appointmentDate.toISOString(),
        clientName: data.clientName,
        clientEmail: data.clientEmail,
        clientPhone: data.clientPhone,
        notes: data.notes || undefined,
      };
      const response = await apiRequest("POST", "/api/bookings", bookingData);
      return response;
    },
    onSuccess: () => {
      setBookingSuccess(true);
      toast({
        title: "Booking Confirmed",
        description: "We've received your appointment request. You'll receive a confirmation email shortly.",
      });
      form.reset();
      setTimeout(() => setBookingSuccess(false), 5000);
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "Booking Failed",
        description: error.message || "Something went wrong. Please try again.",
      });
    },
  });

  const onSubmit = async (data: BookingFormValues) => {
    createBookingMutation.mutate(data);
  };

  if (bookingSuccess) {
    return (
      <section id="booking" className="py-16 md:py-24 lg:py-32 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-xl border-primary/20">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-primary" />
              </div>
              <h3 className="font-serif text-3xl md:text-4xl font-light mb-4" data-testid="text-booking-success-title">
                Booking Confirmed!
              </h3>
              <p className="text-lg text-muted-foreground font-light mb-8" data-testid="text-booking-success-message">
                Thank you for choosing Missy Nail & Spa. We've sent a confirmation email
                with all the details of your appointment.
              </p>
              <Button
                onClick={() => setBookingSuccess(false)}
                variant="outline"
                size="lg"
                className="uppercase tracking-widest"
                data-testid="button-book-another"
              >
                Book Another Appointment
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-16 md:py-24 lg:py-32 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-light mb-4" data-testid="text-booking-title">
            Book Your Appointment
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-light tracking-wide" data-testid="text-booking-subtitle">
            Reserve your time with us and experience luxury nail care
          </p>
        </div>

        <Card className="shadow-xl">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-2xl font-serif font-light" data-testid="text-booking-form-title">
              Appointment Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="serviceId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm uppercase tracking-wide">
                          Select Service
                        </FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-service">
                              <SelectValue placeholder="Choose a service" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {services.map((service) => (
                              <SelectItem key={service.id} value={service.id} data-testid={`option-service-${service.id}`}>
                                {service.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="appointmentTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm uppercase tracking-wide">
                          Preferred Time
                        </FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-time">
                              <SelectValue placeholder="Select time slot" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {timeSlots.map((slot) => (
                              <SelectItem key={slot} value={slot} data-testid={`option-time-${slot}`}>
                                {slot}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="appointmentDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="text-sm uppercase tracking-wide">
                        Appointment Date
                      </FormLabel>
                      <div className="relative">
                        <FormControl>
                          <Button
                            variant="outline"
                            type="button"
                            onClick={() => setShowCalendar(!showCalendar)}
                            className="w-full justify-start text-left font-normal"
                            data-testid="button-date-picker"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span className="text-muted-foreground">Pick a date</span>
                            )}
                          </Button>
                        </FormControl>
                        {showCalendar && (
                          <div className="absolute z-50 mt-2 bg-card border border-border rounded-md shadow-lg p-3">
                            <Calendar
                              mode="single"
                              selected={field.value}
                              onSelect={(date) => {
                                field.onChange(date);
                                setShowCalendar(false);
                              }}
                              disabled={(date) => date < new Date()}
                              initialFocus
                            />
                          </div>
                        )}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="clientName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm uppercase tracking-wide">
                          Full Name
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Jane Doe"
                            {...field}
                            data-testid="input-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="clientPhone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm uppercase tracking-wide">
                          Phone Number
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="(555) 123-4567"
                            {...field}
                            data-testid="input-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="clientEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm uppercase tracking-wide">
                        Email Address
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="jane@example.com"
                          {...field}
                          data-testid="input-email"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm uppercase tracking-wide">
                        Special Requests (Optional)
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Any special requests or preferences..."
                          className="resize-none min-h-[100px]"
                          {...field}
                          data-testid="textarea-notes"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  size="lg"
                  className="w-full uppercase tracking-widest"
                  disabled={createBookingMutation.isPending}
                  data-testid="button-confirm-booking"
                >
                  {createBookingMutation.isPending ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Processing...
                    </span>
                  ) : (
                    "Confirm Booking"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
