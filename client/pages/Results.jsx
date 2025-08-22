import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageCircle, FileText, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

export default function Results() {
  // Mock prescription data
  const prescription = {
    medication: "Amoxicillin 500mg",
    prescriber: "Dr. Sarah Johnson",
    date: "December 28, 2024",
    instructions: "Take 1 capsule by mouth three times daily for 7 days",
    purpose: "Bacterial infection treatment"
  };

  const explanation = {
    whatItIs: "Amoxicillin is an antibiotic that belongs to the penicillin family. It works by stopping bacteria from building their cell walls, which kills the bacteria causing your infection.",
    howToTake: "Take one capsule three times a day (morning, afternoon, and evening) with or without food. Try to space the doses about 8 hours apart.",
    importantNotes: [
      "Complete the full 7-day course even if you feel better",
      "Take at the same times each day for best results",
      "Store at room temperature, away from moisture"
    ],
    sideEffects: {
      common: ["Nausea", "Diarrhea", "Stomach upset"],
      serious: ["Severe allergic reaction", "Severe diarrhea with blood", "Yellowing of skin or eyes"]
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Prescription Explanation</h1>
        <p className="text-muted-foreground">Plain-language breakdown of your medication</p>
      </div>

      {/* Prescription Overview */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-primary" />
            <CardTitle>Prescription Details</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-lg">{prescription.medication}</h3>
              <p className="text-muted-foreground">Prescribed by {prescription.prescriber}</p>
              <p className="text-sm text-muted-foreground">{prescription.date}</p>
            </div>
            <div className="space-y-2">
              <Badge variant="secondary" className="mr-2">
                <Clock className="w-3 h-3 mr-1" />
                7 days
              </Badge>
              <Badge variant="outline">3x daily</Badge>
            </div>
          </div>
          <Separator />
          <div>
            <h4 className="font-medium mb-2">Instructions:</h4>
            <p className="text-muted-foreground">{prescription.instructions}</p>
          </div>
          <div>
            <h4 className="font-medium mb-2">Purpose:</h4>
            <p className="text-muted-foreground">{prescription.purpose}</p>
          </div>
        </CardContent>
      </Card>

      {/* Explanation Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* What it is */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">What is this medication?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">{explanation.whatItIs}</p>
          </CardContent>
        </Card>

        {/* How to take */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">How should I take it?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">{explanation.howToTake}</p>
          </CardContent>
        </Card>

        {/* Important notes */}
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-medical-green" />
              <CardTitle className="text-lg">Important reminders</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {explanation.importantNotes.map((note, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-medical-green rounded-full mt-2 flex-shrink-0" />
                  <span className="text-muted-foreground">{note}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Side effects */}
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-medical-orange" />
              <CardTitle className="text-lg">Possible side effects</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-medium text-sm mb-2">Common (usually mild):</h4>
              <div className="flex flex-wrap gap-1">
                {explanation.sideEffects.common.map((effect, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {effect}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-medium text-sm mb-2">Serious (call doctor):</h4>
              <div className="flex flex-wrap gap-1">
                {explanation.sideEffects.serious.map((effect, index) => (
                  <Badge key={index} variant="destructive" className="text-xs">
                    {effect}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Chatbot */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <MessageCircle className="w-5 h-5 text-primary" />
            <CardTitle>Ask MediMate Assistant</CardTitle>
            <Badge variant="outline" className="ml-auto">AI Powered</Badge>
          </div>
          <CardDescription>
            Have questions about your medication? Chat with our AI assistant for personalized help.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-muted rounded-lg p-6 text-center space-y-4">
            <MessageCircle className="w-12 h-12 text-muted-foreground mx-auto" />
            <div>
              <h3 className="font-medium mb-2">AI Chat Assistant</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Ask questions like "What if I miss a dose?" or "Can I take this with food?"
              </p>
              <Button>Start Conversation</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <Button className="flex-1">
          <Clock className="w-4 h-4 mr-2" />
          Set Up Reminders
        </Button>
        <Button variant="outline" className="flex-1">
          <FileText className="w-4 h-4 mr-2" />
          Save Results
        </Button>
      </div>
    </div>
  );
}
