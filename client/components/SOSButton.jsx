import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Phone, MapPin, User, Heart } from 'lucide-react';

const emergencyContacts = [
  { name: "Emergency Services", number: "911", type: "emergency" },
  { name: "Poison Control", number: "1-800-222-1222", type: "poison" },
  { name: "Crisis Hotline", number: "988", type: "crisis" },
];

export function SOSButton() {
  const [isOpen, setIsOpen] = useState(false);

  const handleEmergencyCall = (number) => {
    window.open(`tel:${number}`, '_self');
  };

  const handleLocationShare = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        const message = `Emergency! My location: https://maps.google.com/?q=${lat},${lng}`;
        
        // In a real app, this would send to emergency contacts or services
        if (navigator.share) {
          navigator.share({
            title: 'Emergency Location',
            text: message,
          });
        } else {
          navigator.clipboard.writeText(message);
          alert('Location copied to clipboard');
        }
      });
    }
  };

  return (
    <>
      {/* Floating SOS Button */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button
            className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-lg z-50 p-0 animate-pulse"
            size="icon"
          >
            <div className="flex flex-col items-center">
              <AlertTriangle className="w-6 h-6 mb-1" />
              <span className="text-xs font-bold">SOS</span>
            </div>
          </Button>
        </DialogTrigger>
        
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2 text-red-600">
              <AlertTriangle className="w-5 h-5" />
              <span>Emergency Assistance</span>
            </DialogTitle>
            <DialogDescription>
              Quick access to emergency services and important contacts
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Emergency Contacts */}
            <div className="space-y-2">
              <h3 className="font-medium text-sm">Emergency Contacts</h3>
              {emergencyContacts.map((contact, index) => (
                <Card key={index} className="cursor-pointer hover:bg-muted/50" onClick={() => handleEmergencyCall(contact.number)}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-red-600" />
                        <CardTitle className="text-sm">{contact.name}</CardTitle>
                      </div>
                      <Badge variant={contact.type === 'emergency' ? 'destructive' : 'secondary'} className="text-xs">
                        {contact.number}
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="space-y-2">
              <h3 className="font-medium text-sm">Quick Actions</h3>
              <div className="grid grid-cols-1 gap-2">
                <Button 
                  variant="outline" 
                  className="justify-start h-auto p-3"
                  onClick={handleLocationShare}
                >
                  <MapPin className="w-4 h-4 mr-3" />
                  <div className="text-left">
                    <div className="font-medium text-sm">Share Location</div>
                    <div className="text-xs text-muted-foreground">Send your current location</div>
                  </div>
                </Button>
                
                <Button 
                  variant="outline" 
                  className="justify-start h-auto p-3"
                  onClick={() => {
                    // In a real app, this would show medical info
                    alert('Medical ID feature coming soon');
                  }}
                >
                  <User className="w-4 h-4 mr-3" />
                  <div className="text-left">
                    <div className="font-medium text-sm">Medical ID</div>
                    <div className="text-xs text-muted-foreground">Show emergency medical info</div>
                  </div>
                </Button>
              </div>
            </div>

            {/* Medical Emergency Note */}
            <Card className="bg-red-50 border-red-200">
              <CardContent className="pt-4">
                <div className="flex items-start space-x-2">
                  <Heart className="w-4 h-4 text-red-600 mt-0.5" />
                  <div className="text-xs text-red-800">
                    <strong>Medical Emergency:</strong> If you're experiencing a life-threatening emergency, 
                    call 911 immediately. This app is for information only and cannot replace emergency services.
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
