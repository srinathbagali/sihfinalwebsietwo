import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Phone, Video, MessageSquare, Users, Clock, CheckCircle, XCircle, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";

const DoctorPortal = () => {
  const navigate = useNavigate();
  const [isAvailable, setIsAvailable] = useState(true);
  const [currentAnswer, setCurrentAnswer] = useState("");

  const pendingCalls = [
    { id: 1, patient: "Rajesh Kumar", symptoms: "Fever, headache", time: "2 min ago", priority: "medium" },
    { id: 2, patient: "Priya Sharma", symptoms: "Chest pain", time: "5 min ago", priority: "high" },
    { id: 3, patient: "Amit Singh", symptoms: "Cough, cold", time: "8 min ago", priority: "low" },
  ];

  const recentConsultations = [
    { id: 1, patient: "Sunita Devi", condition: "Diabetes follow-up", time: "1 hour ago", status: "completed" },
    { id: 2, patient: "Ravi Gupta", condition: "Hypertension", time: "3 hours ago", status: "completed" },
  ];

  const communityQuestions = [
    {
      id: 1,
      question: "What are the early signs of diabetes?",
      askedBy: "Anonymous Patient",
      time: "2 hours ago",
      category: "General",
      answered: false,
    },
    {
      id: 2,
      question: "How to manage blood pressure naturally?",
      askedBy: "Elderly Patient",
      time: "4 hours ago",
      category: "Cardiology",
      answered: true,
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "destructive";
      case "medium": return "default";
      case "low": return "secondary";
      default: return "secondary";
    }
  };

  return (
    <div className="min-h-screen bg-medical-blue p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Doctor Portal</h1>
            <p className="text-muted-foreground">Manage consultations and help patients</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/")}>
            Back to Home
          </Button>
        </div>

        {/* Status Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Doctor Status</span>
              <div className="flex items-center gap-3">
                <span className="text-sm">Available for consultations</span>
                <Switch checked={isAvailable} onCheckedChange={setIsAvailable} />
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-medical-green-light rounded-lg">
                <div className="text-2xl font-bold text-primary">15</div>
                <div className="text-sm text-muted-foreground">Consultations Today</div>
              </div>
              <div className="text-center p-4 bg-medical-green-light rounded-lg">
                <div className="text-2xl font-bold text-accent">3</div>
                <div className="text-sm text-muted-foreground">Pending Calls</div>
              </div>
              <div className="text-center p-4 bg-medical-green-light rounded-lg">
                <div className="text-2xl font-bold text-medical-orange">5</div>
                <div className="text-sm text-muted-foreground">Community Q&A</div>
              </div>
              <div className="text-center p-4 bg-medical-green-light rounded-lg">
                <div className="text-2xl font-bold text-medical-blue-foreground">2.5h</div>
                <div className="text-sm text-muted-foreground">Online Today</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="calls" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="calls">Pending Calls</TabsTrigger>
            <TabsTrigger value="consultations">Recent Consultations</TabsTrigger>
            <TabsTrigger value="qa">Community Q&A</TabsTrigger>
            <TabsTrigger value="patients">Patient History</TabsTrigger>
          </TabsList>

          <TabsContent value="calls" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Pending Patient Calls
                </CardTitle>
                <CardDescription>Patients waiting for consultation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {pendingCalls.map((call) => (
                  <div key={call.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium">{call.patient}</p>
                        <Badge variant={getPriorityColor(call.priority)}>
                          {call.priority} priority
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{call.symptoms}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Waiting {call.time}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <XCircle className="h-4 w-4 mr-1" />
                        Decline
                      </Button>
                      <Button size="sm">
                        <Video className="h-4 w-4 mr-1" />
                        Accept
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="consultations" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Consultations</CardTitle>
                <CardDescription>Your recent patient consultations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentConsultations.map((consultation) => (
                  <div key={consultation.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium">{consultation.patient}</p>
                      <p className="text-sm text-muted-foreground">{consultation.condition}</p>
                      <p className="text-xs text-muted-foreground">{consultation.time}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        {consultation.status}
                      </Badge>
                      <Button size="sm" variant="outline">
                        <FileText className="h-4 w-4 mr-1" />
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="qa" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Community Questions
                </CardTitle>
                <CardDescription>Answer patient questions to help the community</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {communityQuestions.map((question) => (
                  <div key={question.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <p className="font-medium mb-1">{question.question}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>Asked by {question.askedBy}</span>
                          <span>•</span>
                          <span>{question.time}</span>
                          <Badge variant="outline" className="ml-2">{question.category}</Badge>
                        </div>
                      </div>
                      <Badge variant={question.answered ? "default" : "secondary"}>
                        {question.answered ? "Answered" : "Unanswered"}
                      </Badge>
                    </div>
                    {!question.answered && (
                      <div className="space-y-3">
                        <Textarea
                          placeholder="Write your answer to help the community..."
                          value={currentAnswer}
                          onChange={(e) => setCurrentAnswer(e.target.value)}
                          rows={3}
                        />
                        <Button size="sm">Submit Answer</Button>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="patients" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Patient History
                </CardTitle>
                <CardDescription>Access patient medical records during consultations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Patient history will appear here during active consultations</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DoctorPortal;