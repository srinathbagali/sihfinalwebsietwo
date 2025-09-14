import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Search, Phone, Video, MessageSquare, Pill, FileText, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PatientPortal = () => {
  const navigate = useNavigate();
  const [symptoms, setSymptoms] = useState("");
  const [medicineSearch, setMedicineSearch] = useState("");

  const availableDoctors = [
    { id: 1, name: "Dr. Singh (General)", status: "available", speciality: "General Medicine" },
    { id: 2, name: "Dr. Kaur (Pediatric)", status: "busy", speciality: "Pediatrics" },
    { id: 3, name: "Dr. Sharma (Cardio)", status: "available", speciality: "Cardiology" },
  ];

  const nearbyPharmacies = [
    { name: "City Medical Store", distance: "0.5 km", inStock: true },
    { name: "Health Plus Pharmacy", distance: "1.2 km", inStock: false },
    { name: "Care Pharmacy", distance: "2.1 km", inStock: true },
  ];

  return (
    <div className="min-h-screen bg-medical-green-light p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Patient Portal</h1>
            <p className="text-muted-foreground">Welcome back! Access healthcare from anywhere</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/")}>
            Back to Home
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Video className="h-5 w-5 text-primary" />
                Video Consultation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">Talk to available doctors instantly</p>
              <Button className="w-full">Start Video Call</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Phone className="h-5 w-5 text-accent" />
                Phone Consultation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">Quick voice consultation</p>
              <Button variant="secondary" className="w-full">Call Now</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate("/qa-forum")}>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <MessageSquare className="h-5 w-5 text-medical-blue-foreground" />
                Q&A Forum
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">Ask questions to community</p>
              <Button variant="outline" className="w-full">Browse Forum</Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* AI Symptom Checker */}
          <Card>
            <CardHeader>
              <CardTitle>AI Symptom Checker</CardTitle>
              <CardDescription>Describe your symptoms for initial guidance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Describe your symptoms in detail..."
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                rows={4}
              />
              <Button className="w-full">Analyze Symptoms</Button>
              {symptoms && (
                <div className="bg-medical-green-light p-4 rounded-lg">
                  <p className="text-sm">
                    <strong>Initial Assessment:</strong> Based on your symptoms, consider consulting a general physician. 
                    This is not a diagnosis - please consult a doctor for proper evaluation.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Available Doctors */}
          <Card>
            <CardHeader>
              <CardTitle>Available Doctors</CardTitle>
              <CardDescription>Connect with doctors instantly</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {availableDoctors.map((doctor) => (
                <div key={doctor.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{doctor.name}</p>
                    <p className="text-sm text-muted-foreground">{doctor.speciality}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={doctor.status === "available" ? "default" : "secondary"}>
                      {doctor.status}
                    </Badge>
                    {doctor.status === "available" && (
                      <Button size="sm">
                        <Phone className="h-4 w-4 mr-1" />
                        Call
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Medicine Search */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Pill className="h-5 w-5" />
                Medicine Search
              </CardTitle>
              <CardDescription>Find medicines at nearby pharmacies</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Search medicine name..."
                  value={medicineSearch}
                  onChange={(e) => setMedicineSearch(e.target.value)}
                />
                <Button variant="outline" size="icon">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
              {medicineSearch && (
                <div className="space-y-2">
                  <p className="font-medium text-sm">Results for "{medicineSearch}":</p>
                  {nearbyPharmacies.map((pharmacy, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium text-sm">{pharmacy.name}</p>
                        <p className="text-xs text-muted-foreground">{pharmacy.distance} away</p>
                      </div>
                      <Badge variant={pharmacy.inStock ? "default" : "secondary"}>
                        {pharmacy.inStock ? "In Stock" : "Out of Stock"}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Health Records */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                My Health Records
              </CardTitle>
              <CardDescription>Access your digital health history</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-muted/50">
                  <div>
                    <p className="font-medium text-sm">Last Consultation</p>
                    <p className="text-xs text-muted-foreground">Dr. Singh - 2 days ago</p>
                  </div>
                  <ChevronRight className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-muted/50">
                  <div>
                    <p className="font-medium text-sm">Lab Reports</p>
                    <p className="text-xs text-muted-foreground">Blood Test - 1 week ago</p>
                  </div>
                  <ChevronRight className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-muted/50">
                  <div>
                    <p className="font-medium text-sm">Prescriptions</p>
                    <p className="text-xs text-muted-foreground">3 active prescriptions</p>
                  </div>
                  <ChevronRight className="h-4 w-4" />
                </div>
              </div>
              <Button variant="outline" className="w-full">
                View All Records
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PatientPortal;