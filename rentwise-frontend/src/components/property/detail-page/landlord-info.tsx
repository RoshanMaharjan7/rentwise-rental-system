import { Check, Clock, MessageSquare, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import Link from "next/link";

// LandlordInfo component is used to display the landlord information on the detail page
const LandlordInfo = ({ landlord, propertyTitle }: { landlord: any, propertyTitle: string }) => {

  // Function to encode the property title for the email subject
  const handleEmailLandlord = () => {
    const email = landlord.email;
    const subject = `${propertyTitle} - Inquiry`;
    const mailtoUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&subject=${encodeURIComponent(subject)}`;
    window.open(mailtoUrl, '_blank');
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Landlord Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
            <User className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium">{landlord.username}</p>
          </div>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <p>Response time: {landlord.responseTime}</p>
          </div>
          <div className="flex items-center gap-2">
            <Check className="h-4 w-4 text-muted-foreground" />
            <p>Response rate: {landlord.responseRate}</p>
          </div>
        </div>
        <Separator />

        
        <Button variant="outline" className="w-full" onClick={handleEmailLandlord}>
          <MessageSquare className="mr-2 h-4 w-4" />
          Contact Landlord
        </Button>
      </CardContent>
    </Card>
  );
};

export default LandlordInfo;
