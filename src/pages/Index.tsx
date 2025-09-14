import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Stethoscope, Pill, MessageSquare, Heart, Shield, Phone, Video } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-green-light to-medical-blue">
      {/* Header */}
      <div className="bg-white/95 backdrop-blur-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">RuralCare</h1>
                <p className="text-sm text-muted-foreground">Healthcare for Everyone</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="flex items-center gap-1">
                <Shield className="h-3 w-3" />
                Secure & Private
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
        {/* Hero Section */}
        <div className="text-center space-y-6">
          <h2 className="text-5xl font-bold text-foreground">
            Healthcare Access for <span className="text-primary">173 Villages</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Connecting rural communities with doctors, medicines, and healthcare services. 
            No more long travels, missed work days, or unavailable specialists.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Phone className="h-4 w-4" />
              Voice Calls
            </div>
            <div className="flex items-center gap-1">
              <Video className="h-4 w-4" />
              Video Consultations
            </div>
            <div className="flex items-center gap-1">
              <MessageSquare className="h-4 w-4" />
              Multilingual Support
            </div>
          </div>
        </div>

        {/* Portal Selection */}
        <div className="space-y-8">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-foreground mb-2">Choose Your Portal</h3>
            <p className="text-muted-foreground">Select the portal that matches your role</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Patient Portal */}
            <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer group" onClick={() => navigate("/patient-portal")}>
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Patient Portal</CardTitle>
                <CardDescription>For patients seeking medical care</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>AI-powered symptom checker</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span>Video & voice consultations</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-medical-blue-foreground rounded-full"></div>
                    <span>Find medicines nearby</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-medical-orange rounded-full"></div>
                    <span>Digital health records</span>
                  </div>
                </div>
                <Button className="w-full group-hover:shadow-md transition-shadow">
                  Enter Patient Portal
                </Button>
              </CardContent>
            </Card>

            {/* Doctor Portal */}
            <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer group" onClick={() => navigate("/doctor-portal")}>
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                  <Stethoscope className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-2xl">Doctor Portal</CardTitle>
                <CardDescription>For medical professionals</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Verified doctor login</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span>Accept/reject patient calls</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-medical-blue-foreground rounded-full"></div>
                    <span>Patient history access</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-medical-orange rounded-full"></div>
                    <span>Community Q&A</span>
                  </div>
                </div>
                <Button variant="secondary" className="w-full group-hover:shadow-md transition-shadow">
                  Enter Doctor Portal
                </Button>
              </CardContent>
            </Card>

            {/* Pharmacy Portal */}
            <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer group" onClick={() => navigate("/pharmacy-portal")}>
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-medical-blue/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-medical-blue/20 transition-colors">
                  <Pill className="h-8 w-8 text-medical-blue-foreground" />
                </div>
                <CardTitle className="text-2xl">Pharmacy Portal</CardTitle>
                <CardDescription>For medicine shop owners</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Update medicine stock</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span>Real-time availability</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-medical-blue-foreground rounded-full"></div>
                    <span>Home delivery options</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-medical-orange rounded-full"></div>
                    <span>Order management</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full group-hover:shadow-md transition-shadow">
                  Enter Pharmacy Portal
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Community Q&A Section */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 text-center">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-medical-orange/10 rounded-full flex items-center justify-center mx-auto">
              <MessageSquare className="h-8 w-8 text-medical-orange" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">Community Q&A Forum</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Ask health questions and get answers from qualified doctors. Help reduce doctor load 
              while getting instant guidance from community knowledge.
            </p>
            <Button onClick={() => navigate("/qa-forum")} size="lg" className="mt-4">
              Browse Q&A Forum
            </Button>
          </div>
        </div>

        {/* Impact Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-primary">173</div>
            <div className="text-sm text-muted-foreground">Villages Connected</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-accent">11+</div>
            <div className="text-sm text-muted-foreground">Doctors Available</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-medical-blue-foreground">50+</div>
            <div className="text-sm text-muted-foreground">Pharmacies Listed</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-medical-orange">24/7</div>
            <div className="text-sm text-muted-foreground">Healthcare Access</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
