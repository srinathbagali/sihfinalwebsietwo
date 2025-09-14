import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageSquare, Plus, Search, ThumbsUp, Clock, User, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const QAForum = () => {
  const navigate = useNavigate();
  const [newQuestion, setNewQuestion] = useState({ title: "", description: "", category: "" });
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    "General Medicine", "Cardiology", "Pediatrics", "Diabetes", "Hypertension", 
    "Mental Health", "Nutrition", "Emergency", "Pregnancy", "Elderly Care"
  ];

  const [questions, setQuestions] = useState([
    {
      id: 1,
      title: "What are the early warning signs of diabetes?",
      description: "I'm 45 years old and my family has a history of diabetes. What symptoms should I watch out for?",
      category: "Diabetes",
      askedBy: "Concerned Patient",
      askedTime: "2 hours ago",
      answers: 3,
      likes: 12,
      answered: true,
      bestAnswer: "Early signs include increased thirst, frequent urination, unexplained weight loss, fatigue, and blurred vision. If you notice these symptoms, consult a doctor for proper testing.",
      answeredBy: "Dr. Sharma"
    },
    {
      id: 2,
      title: "How to manage high blood pressure naturally?",
      description: "My BP is consistently 140/90. Are there natural ways to control it along with medication?",
      category: "Cardiology",
      askedBy: "Health Seeker",
      askedTime: "4 hours ago",
      answers: 5,
      likes: 18,
      answered: true,
      bestAnswer: "Along with prescribed medication, try: regular exercise (30 min daily), reduce salt intake, maintain healthy weight, limit alcohol, quit smoking, manage stress through meditation, and eat potassium-rich foods.",
      answeredBy: "Dr. Kaur"
    },
    {
      id: 3,
      title: "Safe fever management for children under 5?",
      description: "My 3-year-old has a fever of 101°F. What's the safest way to bring it down at home?",
      category: "Pediatrics",
      askedBy: "Worried Parent",
      askedTime: "6 hours ago",
      answers: 0,
      likes: 8,
      answered: false
    },
    {
      id: 4,
      title: "Best foods for boosting immunity",
      description: "I frequently get cold and flu. What foods can help strengthen my immune system?",
      category: "Nutrition",
      askedBy: "Health Enthusiast",
      askedTime: "8 hours ago",
      answers: 2,
      likes: 15,
      answered: true,
      bestAnswer: "Include vitamin C rich foods (citrus fruits, berries), zinc sources (nuts, seeds), probiotics (yogurt), garlic, ginger, turmeric, green tea, and plenty of fruits and vegetables. Stay hydrated and get adequate sleep.",
      answeredBy: "Dr. Nutritionist"
    },
    {
      id: 5,
      title: "When to seek emergency care for chest pain?",
      description: "How do I know if chest pain requires immediate medical attention?",
      category: "Emergency",
      askedBy: "Cautious Individual",
      askedTime: "1 day ago",
      answers: 1,
      likes: 25,
      answered: true,
      bestAnswer: "Seek immediate care if chest pain is severe, crushing, radiates to arm/jaw/back, accompanied by shortness of breath, sweating, nausea, or dizziness. Don't wait - call emergency services immediately.",
      answeredBy: "Dr. Emergency Medicine"
    }
  ]);

  const filteredQuestions = questions.filter(q => 
    q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addNewQuestion = () => {
    if (newQuestion.title && newQuestion.description && newQuestion.category) {
      const question = {
        id: Date.now(),
        title: newQuestion.title,
        description: newQuestion.description,
        category: newQuestion.category,
        askedBy: "Anonymous User",
        askedTime: "Just now",
        answers: 0,
        likes: 0,
        answered: false
      };
      setQuestions(prev => [question, ...prev]);
      setNewQuestion({ title: "", description: "", category: "" });
    }
  };

  return (
    <div className="min-h-screen bg-medical-blue p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Community Q&A Forum</h1>
            <p className="text-muted-foreground">Ask questions and get answers from medical professionals</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/")}>
            Back to Home
          </Button>
        </div>

        {/* Search and Ask Question */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Ask Question
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Ask a Health Question</DialogTitle>
                <DialogDescription>
                  Get answers from qualified doctors and help the community learn
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Question Title</Label>
                  <Input
                    id="title"
                    value={newQuestion.title}
                    onChange={(e) => setNewQuestion(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g., What are the symptoms of..."
                  />
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select onValueChange={(value) => setNewQuestion(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="description">Detailed Description</Label>
                  <Textarea
                    id="description"
                    rows={4}
                    value={newQuestion.description}
                    onChange={(e) => setNewQuestion(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Provide detailed information about your question..."
                  />
                </div>
                <Button onClick={addNewQuestion} className="w-full">
                  Submit Question
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all">All Questions</TabsTrigger>
            <TabsTrigger value="answered">Answered</TabsTrigger>
            <TabsTrigger value="unanswered">Unanswered</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {filteredQuestions.map((question) => (
              <Card key={question.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">{question.title}</CardTitle>
                      <CardDescription className="text-base mb-3">
                        {question.description}
                      </CardDescription>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="h-4 w-4" />
                          {question.askedBy}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {question.askedTime}
                        </div>
                        <Badge variant="outline">{question.category}</Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      {question.answered && (
                        <Badge variant="default" className="flex items-center gap-1">
                          <CheckCircle className="h-3 w-3" />
                          Answered
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                {question.answered && question.bestAnswer && (
                  <CardContent className="pt-0">
                    <div className="bg-medical-green-light p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="font-medium text-sm">Best Answer by {question.answeredBy}</span>
                      </div>
                      <p className="text-sm">{question.bestAnswer}</p>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm">
                          <ThumbsUp className="h-4 w-4 mr-1" />
                          {question.likes}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MessageSquare className="h-4 w-4 mr-1" />
                          {question.answers} answers
                        </Button>
                      </div>
                      <Button variant="outline" size="sm">
                        View Full Discussion
                      </Button>
                    </div>
                  </CardContent>
                )}
                {!question.answered && (
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm">
                          <ThumbsUp className="h-4 w-4 mr-1" />
                          {question.likes}
                        </Button>
                        <span className="text-sm text-muted-foreground">
                          {question.answers} answers
                        </span>
                      </div>
                      <Button size="sm">
                        <MessageSquare className="h-4 w-4 mr-1" />
                        Answer Question
                      </Button>
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="answered" className="space-y-4">
            {filteredQuestions.filter(q => q.answered).map((question) => (
              <Card key={question.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">{question.title}</CardTitle>
                      <CardDescription className="text-base mb-3">
                        {question.description}
                      </CardDescription>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="h-4 w-4" />
                          {question.askedBy}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {question.askedTime}
                        </div>
                        <Badge variant="outline">{question.category}</Badge>
                      </div>
                    </div>
                    <Badge variant="default" className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" />
                      Answered
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="bg-medical-green-light p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span className="font-medium text-sm">Best Answer by {question.answeredBy}</span>
                    </div>
                    <p className="text-sm">{question.bestAnswer}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="unanswered" className="space-y-4">
            {filteredQuestions.filter(q => !q.answered).map((question) => (
              <Card key={question.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">{question.title}</CardTitle>
                      <CardDescription className="text-base mb-3">
                        {question.description}
                      </CardDescription>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="h-4 w-4" />
                          {question.askedBy}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {question.askedTime}
                        </div>
                        <Badge variant="outline">{question.category}</Badge>
                      </div>
                    </div>
                    <Badge variant="secondary">Needs Answer</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Button variant="ghost" size="sm">
                        <ThumbsUp className="h-4 w-4 mr-1" />
                        {question.likes}
                      </Button>
                      <span className="text-sm text-muted-foreground">
                        Waiting for doctor's answer
                      </span>
                    </div>
                    <Button size="sm">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      Answer Question
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default QAForum;