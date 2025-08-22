import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Camera, 
  Upload, 
  Scan, 
  Heart, 
  Shield, 
  Clock, 
  Users, 
  FileText,
  MessageCircle,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

export default function Index() {
  const [uploadMethod, setUploadMethod] = useState(null);

  const features = [
    {
      icon: MessageCircle,
      title: "AI-Powered Explanations",
      description: "Get clear, simple explanations of your prescriptions in plain language",
      color: "text-primary"
    },
    {
      icon: Clock,
      title: "Smart Reminders",
      description: "Never miss a dose with personalized medication schedules",
      color: "text-medical-green"
    },
    {
      icon: Users,
      title: "Family Management",
      description: "Manage medications for your entire family in one place",
      color: "text-medical-orange"
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Your health information is protected with enterprise-grade security",
      color: "text-primary"
    }
  ];

  const handleScanPrescription = () => {
    // In a real app, this would trigger camera or file upload
    // For now, we'll redirect to results page
    window.location.href = '/results';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-medical-light">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12 text-center space-y-8">
        <div className="space-y-4">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="flex items-center justify-center w-16 h-16 bg-primary rounded-2xl">
              <Heart className="w-8 h-8 text-primary-foreground" fill="currentColor" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-foreground">
            MediMate
          </h1>
          <p className="text-xl md:text-2xl text-primary font-medium">
            AI-powered Prescription Companion
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Understanding your medications shouldn't be complicated. Get instant, 
            plain-language explanations of your prescriptions and stay on top of your health.
          </p>
        </div>

        {/* Upload/Scan Section */}
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Start by scanning your prescription</CardTitle>
            <CardDescription className="text-base">
              Take a photo or upload an image of your prescription to get started
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                size="lg"
                className="h-20 flex-col space-y-2"
                onClick={() => setUploadMethod('camera')}
              >
                <Camera className="w-8 h-8" />
                <span>Take Photo</span>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-20 flex-col space-y-2"
                onClick={() => setUploadMethod('upload')}
              >
                <Upload className="w-8 h-8" />
                <span>Upload Image</span>
              </Button>
            </div>
            
            {uploadMethod && (
              <div className="p-4 bg-muted rounded-lg text-center space-y-4">
                <Scan className="w-12 h-12 text-muted-foreground mx-auto" />
                <div>
                  <h3 className="font-medium mb-2">Processing prescription...</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Our AI is analyzing your prescription for detailed explanations
                  </p>
                  <Button onClick={handleScanPrescription}>
                    View Results
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4" />
              <span>Your prescription data is encrypted and secure</span>
            </div>
          </CardContent>
        </Card>

        {/* Quick Access */}
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/results">
            <Button variant="outline" size="sm">
              <FileText className="w-4 h-4 mr-2" />
              View Sample Results
            </Button>
          </Link>
          <Link to="/dose-tracking">
            <Button variant="outline" size="sm">
              <Clock className="w-4 h-4 mr-2" />
              Set Reminders
            </Button>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Everything you need to manage your medications
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            MediMate makes it easy to understand your prescriptions, track doses, 
            and keep your family healthy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="text-center h-full">
                <CardHeader className="space-y-4">
                  <div className="mx-auto w-12 h-12 bg-muted rounded-xl flex items-center justify-center">
                    <Icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* How it Works */}
      <div className="bg-muted/50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              How MediMate works
            </h2>
            <p className="text-muted-foreground">
              Get medication insights in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-xl">
                1
              </div>
              <h3 className="text-xl font-semibold">Scan Prescription</h3>
              <p className="text-muted-foreground">
                Take a photo or upload your prescription image
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-xl">
                2
              </div>
              <h3 className="text-xl font-semibold">AI Analysis</h3>
              <p className="text-muted-foreground">
                Our AI reads and analyzes your medication details
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-xl">
                3
              </div>
              <h3 className="text-xl font-semibold">Get Insights</h3>
              <p className="text-muted-foreground">
                Receive clear explanations and set up reminders
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Section */}
      <div className="container mx-auto px-4 py-16 text-center">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <div className="flex items-center justify-center space-x-2 mb-4">
              <CheckCircle className="w-6 h-6 text-medical-green" />
              <Badge variant="secondary">Trusted by healthcare professionals</Badge>
            </div>
            <CardTitle className="text-2xl">Your health, our priority</CardTitle>
            <CardDescription className="text-base">
              MediMate is designed with patient safety and privacy in mind. 
              Our explanations complement, but never replace, professional medical advice.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Always consult your healthcare provider for medical decisions. 
              MediMate provides educational information only.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
