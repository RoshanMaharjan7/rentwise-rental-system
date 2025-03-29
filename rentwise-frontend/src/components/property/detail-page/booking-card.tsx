"use client"

import { useState } from "react"
import { Calendar, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"

// BookingCard component is used to display the booking card on the detail page
export function BookingCard({ property }: { property: any }) {
  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Form state
  const [bookingForm, setBookingForm] = useState({
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
    message: "",
    contactMethod: "email",
  })

  // Handle form input changes
  const handleInputChange = (e: any) => {
    const { name, value } = e.target
    setBookingForm((prev) => ({ ...prev, [name]: value }))
  }

  // Handle radio input changes
  const handleRadioChange = (value: string) => {
    setBookingForm((prev) => ({ ...prev, contactMethod: value }))
  }

  // Handle select input changes
  const handleSelectChange = (name: string, value: string) => {
    setBookingForm((prev) => ({ ...prev, [name]: value }))
  }

  // Submit booking request
  const handleSubmitBooking = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Close dialog and show success message
      setIsBookingDialogOpen(false)
      alert("Booking request submitted successfully! The landlord will contact you soon.")
    } catch (error) {
      console.error("Error submitting booking request:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="font-poppins">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">${property.price}</CardTitle>
        <CardDescription>per month</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span>Available Now</span>
        </div>
        <Separator />
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Security Deposit</span>
            <span className="font-medium">${property.price}</span>
          </div>
        </div>
        <Dialog open={isBookingDialogOpen} onOpenChange={setIsBookingDialogOpen}>
          <DialogTrigger asChild>
            <Button className="w-full">Schedule a Viewing</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] font-poppins">
            <DialogHeader>
              <DialogTitle>Schedule a Viewing</DialogTitle>
              <DialogDescription>Fill out the form below to schedule a viewing of this property.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmitBooking} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Preferred Date</Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    value={bookingForm.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Preferred Time</Label>
                  <Select value={bookingForm.time} onValueChange={(value) => handleSelectChange("time", value)}>
                    <SelectTrigger id="time" className="w-full">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="morning">Morning (9AM - 12PM)</SelectItem>
                      <SelectItem value="afternoon">Afternoon (12PM - 5PM)</SelectItem>
                      <SelectItem value="evening">Evening (5PM - 8PM)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
             
              <div className="space-y-2">
                <Label htmlFor="message">Additional Information</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={bookingForm.message}
                  onChange={handleInputChange}
                  placeholder="Any specific questions or requirements..."
                  className="min-h-[100px]"
                />
              </div>
              <div className="space-y-2">
                <Label>Preferred Contact Method</Label>
                <RadioGroup value={bookingForm.contactMethod} onValueChange={handleRadioChange} className="flex gap-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="email" id="contact-email" />
                    <Label htmlFor="contact-email">Email</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="phone" id="contact-phone" />
                    <Label htmlFor="contact-phone">Phone</Label>
                  </div>
                </RadioGroup>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Request"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
       
      </CardContent>
    </Card>
  )
}

