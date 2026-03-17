import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { courses } from "@/data/courses";
import { 
  Clock, 
  BookOpen, 
  Users, 
  Star, 
  Play, 
  CheckCircle2, 
  Award,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Video,
  FileText,
  Code2,
  ClipboardCheck,
  Trophy,
  Target,
  Zap,
  ListChecks,
  HelpCircle,
  FolderKanban,
  X,
  Upload,
  FileArchive
} from "lucide-react";
import QuizPlayer from "@/components/courses/QuizPlayer";
import { quizQuestionsMap } from "@/data/quizQuestions";
import { QuizQuestion } from "@/components/courses/CourseCard";
import { useAuth } from "@/components/auth/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

type TabType = "curriculum" | "tasks" | "assessments";

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const course = courses.find(c => c.id === id);
  const [activeTab, setActiveTab] = useState<TabType>("curriculum");
  const [expandedModules, setExpandedModules] = useState<Set<number>>(new Set([0]));
  const [activeQuiz, setActiveQuiz] = useState<{ title: string; questions: QuizQuestion[]; passingScore: number } | null>(null);
  const [activeLesson, setActiveLesson] = useState<{ title: string; content: string } | null>(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [submissions, setSubmissions] = useState<Record<string, string>>({});
  const [isEnrolled, setIsEnrolled] = useState(false);

  useEffect(() => {
    if (course) {
      const enrollmentKey = `skillpath_enrolled_${course.id}`;
      setIsEnrolled(localStorage.getItem(enrollmentKey) === "true");
    }
  }, [course]);

  const handleFileUpload = (id: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.name.endsWith('.pdf') || file.name.endsWith('.docx')) {
        setSubmissions(prev => ({ ...prev, [id]: file.name }));
        alert(`${file.name} uploaded successfully!`);
      } else {
        alert("Please upload a .pdf or .docx file.");
      }
    }
  };

  if (!course) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-32 pb-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-display text-3xl font-bold text-foreground mb-4">
              Course Not Found
            </h1>
            <Link to="/courses">
              <Button variant="accent">Browse All Courses</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleStartQuiz = (assessment: any) => {
    const quizKey = `${course.id}__${assessment.title}`;
    const questions = quizQuestionsMap[quizKey];
    
    if (questions) {
      setActiveQuiz({
        title: assessment.title,
        questions,
        passingScore: assessment.passingScore || 70
      });
    } else {
      console.warn(`No questions found for quiz: ${quizKey}`);
      // Fallback or alert could be added here
    }
  };

  const levelStyles = {
    beginner: "badge-beginner",
    intermediate: "badge-intermediate",
    advanced: "badge-advanced",
  };

  const difficultyStyles = {
    easy: "bg-emerald-100 text-emerald-700",
    medium: "bg-amber-100 text-amber-700",
    hard: "bg-rose-100 text-rose-700",
  };

  const toggleModule = (index: number) => {
    setExpandedModules(prev => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const lessonTypeIcon = (type: "video" | "reading" | "exercise") => {
    switch (type) {
      case "video":
        return <Video className="w-4 h-4 text-skill-cyan" />;
      case "reading":
        return <FileText className="w-4 h-4 text-skill-purple" />;
      case "exercise":
        return <Code2 className="w-4 h-4 text-skill-orange" />;
    }
  };

  const lessonTypeBadge = (type: "video" | "reading" | "exercise") => {
    const styles = {
      video: "bg-skill-cyan/10 text-skill-cyan",
      reading: "bg-purple-100 text-skill-purple",
      exercise: "bg-orange-100 text-skill-orange",
    };
    return (
      <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${styles[type]}`}>
        {type}
      </span>
    );
  };

  const totalLessonsFromCurriculum = course.curriculum?.reduce(
    (acc, mod) => acc + mod.lessons.length, 0
  ) ?? course.lessons;

  const tabs: { key: TabType; label: string; icon: React.ReactNode; count?: number }[] = [
    { 
      key: "curriculum", 
      label: "Curriculum", 
      icon: <BookOpen className="w-4 h-4" />, 
      count: course.curriculum?.length 
    },
    { 
      key: "tasks", 
      label: "Tasks", 
      icon: <Target className="w-4 h-4" />, 
      count: course.tasks?.length 
    },
    { 
      key: "assessments", 
      label: "Assessments", 
      icon: <ClipboardCheck className="w-4 h-4" />, 
      count: course.assessments?.length 
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 bg-gradient-hero">
        <div className="absolute inset-0 hero-pattern opacity-50" />
        <div className="container mx-auto px-4 relative z-10">
          <Link to="/courses" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Courses
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className={`badge-level ${levelStyles[course.level]} mb-4 inline-block capitalize`}>
                {course.level}
              </span>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                {course.title}
              </h1>
              <p className="text-lg text-white/70 mb-6">
                {course.description}
              </p>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-6 text-white/80 mb-8">
                <span className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  {course.duration}
                </span>
                <span className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  {totalLessonsFromCurriculum} lessons
                </span>
                <span className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  {course.students.toLocaleString()} enrolled
                </span>
                <span className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-skill-orange fill-skill-orange" />
                  {course.rating} rating
                </span>
              </div>

              {/* Instructor */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-full bg-skill-cyan/20 flex items-center justify-center text-skill-cyan font-semibold">
                  {course.instructor.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-white font-medium">{course.instructor}</p>
                  <p className="text-white/60 text-sm">Course Instructor</p>
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="cta" size="xl" className="gap-2">
                  <Play className="w-5 h-5" />
                  Start Learning Now
                </Button>
               
              </div>
            </div>

            {/* Course Image */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-skill-cyan/20 to-skill-orange/20 rounded-2xl blur-2xl" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full aspect-video object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                 
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* What You'll Learn */}
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                  What You'll Learn
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    "Master core concepts and fundamentals",
                    "Build real-world projects from scratch",
                    "Learn industry best practices",
                    "Understand advanced patterns and techniques",
                    "Debug and troubleshoot effectively",
                    "Write clean, maintainable code",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-skill-cyan flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tabs */}
              <div>
                <div className="flex gap-1 p-1 bg-muted rounded-xl mb-6">
                  {tabs.map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium text-sm transition-all duration-200 ${
                        activeTab === tab.key
                          ? "bg-card text-foreground shadow-md"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {tab.icon}
                      <span className="hidden sm:inline">{tab.label}</span>
                      {tab.count !== undefined && (
                        <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                          activeTab === tab.key
                            ? "bg-skill-cyan/10 text-skill-cyan"
                            : "bg-muted-foreground/10 text-muted-foreground"
                        }`}>
                          {tab.count}
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                {/* Curriculum Tab */}
                {activeTab === "curriculum" && (
                  <div className="space-y-3 animate-fade-in">
                    {course.curriculum?.map((module, moduleIndex) => (
                      <div key={module.title} className="skill-card !p-0 overflow-hidden">
                        {/* Module Header */}
                        <div
                          onClick={() => toggleModule(moduleIndex)}
                          className="w-full flex items-center justify-between p-5 hover:bg-muted/50 transition-colors cursor-pointer"
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              toggleModule(moduleIndex);
                            }
                          }}
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-skill-cyan/20 to-skill-cyan/5 text-skill-cyan flex items-center justify-center font-bold text-sm flex-shrink-0">
                               {moduleIndex + 1}
                            </div>
                          <div className="flex items-center gap-3">
                            <div className="text-left">
                              <h3 className="font-semibold text-foreground">{module.title}</h3>
                              <p className="text-sm text-muted-foreground mt-0.5">
                                {module.lessons.length} lessons • {module.duration}
                              </p>
                            </div>
                          </div>
                          </div>
                          {expandedModules.has(moduleIndex) ? (
                            <ChevronDown className="w-5 h-5 text-muted-foreground transition-transform" />
                          ) : (
                            <ChevronRight className="w-5 h-5 text-muted-foreground transition-transform" />
                          )}
                        </div>

                        {/* Module Lessons (expandable) */}
                        {expandedModules.has(moduleIndex) && (
                          <div className="border-t border-border animate-fade-in">
                            {module.lessons.map((lesson, lessonIndex) => (
                              <div
                                key={lesson.title}
                                onClick={() => {
                                  if (lesson.type !== "video" && lesson.content) {
                                    setActiveLesson({ title: lesson.title, content: lesson.content });
                                  }
                                }}
                                className={`flex items-center justify-between px-5 py-3.5 transition-colors ${
                                  (lessonIndex < module.lessons.length - 1 || module.content) ? "border-b border-border/50" : ""
                                } ${lesson.type !== "video" && lesson.content ? "cursor-pointer hover:bg-muted/30" : "cursor-default"}`}
                              >
                                <div className="flex items-center gap-3">
                                  {lessonTypeIcon(lesson.type)}
                                  <span className={`text-sm transition-colors ${
                                    lesson.type !== "video" && lesson.content ? "text-foreground group-hover:text-skill-cyan" : "text-muted-foreground"
                                  }`}>{lesson.title}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                  {lessonTypeBadge(lesson.type)}
                                  <span className="text-xs text-muted-foreground whitespace-nowrap">{lesson.duration}</span>
                                </div>
                              </div>
                            ))}
                            
                            {/* Session Overview as a Reading Lesson */}
                            {module.content && (
                              <div
                                onClick={() => setActiveLesson({ title: `${module.title} - Overview`, content: module.content })}
                                className="flex items-center justify-between px-5 py-3.5 hover:bg-muted/30 transition-colors cursor-pointer group"
                              >
                                <div className="flex items-center gap-3">
                                  <FileText className="w-4 h-4 text-skill-cyan" />
                                  <span className="text-sm font-medium text-skill-cyan group-hover:underline">Full Session Overview</span>
                                </div>
                                <div className="flex items-center gap-3">
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-skill-cyan/10 text-skill-cyan uppercase">
                                    Reading
                                  </span>
                                  <span className="text-xs text-muted-foreground whitespace-nowrap">10 min</span>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}

                    {!course.curriculum && (
                      <div className="text-center py-12 text-muted-foreground">
                        <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-40" />
                        <p>Curriculum details coming soon.</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Tasks Tab */}
                {activeTab === "tasks" && (
                  <div className="space-y-4 animate-fade-in">
                    <p className="text-muted-foreground text-sm mb-2">
                      Hands-on coding tasks to reinforce what you've learned. Complete these to build real skills.
                    </p>
                    {course.tasks?.map((task) => (
                      <div key={task.title} className="skill-card group/task">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-skill-orange/20 to-skill-orange/5 flex items-center justify-center flex-shrink-0">
                              <Zap className="w-5 h-5 text-skill-orange" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">{task.title}</h3>
                              <div className="flex items-center gap-3 mt-1">
                                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${difficultyStyles[task.difficulty]}`}>
                                  {task.difficulty}
                                </span>
                                <span className="text-xs text-muted-foreground flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {task.estimatedTime}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                          {task.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-1.5">
                            {task.skills.map((skill) => (
                              <span
                                key={skill}
                                className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-muted text-muted-foreground"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-2">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="gap-1.5 flex-shrink-0 ml-4 relative"
                            >
                              <Upload className="w-3.5 h-3.5" />
                              {submissions[task.title] ? "Resubmit" : "Submit Solution"}
                              <input 
                                type="file" 
                                className="absolute inset-0 opacity-0 cursor-pointer" 
                                accept=".pdf,.docx"
                                onChange={(e) => handleFileUpload(task.title, e)}
                              />
                            </Button>
                            <Button 
                              variant="accent" 
                              size="sm" 
                              className="gap-1.5 flex-shrink-0"
                              onClick={() => task.content && setActiveLesson({ title: `Task: ${task.title}`, content: task.content })}
                            >
                              <Play className="w-3.5 h-3.5" />
                              Start Task
                            </Button>
                          </div>
                        </div>
                        {submissions[task.title] && (
                          <div className="mt-3 flex items-center gap-2 text-xs text-skill-cyan bg-skill-cyan/5 p-2 rounded-lg border border-skill-cyan/10">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Submitted: <strong>{submissions[task.title]}</strong></span>
                          </div>
                        )}
                      </div>
                    ))}

                    {!course.tasks && (
                      <div className="text-center py-12 text-muted-foreground">
                        <Target className="w-12 h-12 mx-auto mb-3 opacity-40" />
                        <p>Tasks will be available soon.</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Assessments Tab */}
                {activeTab === "assessments" && (
                  <div className="space-y-4 animate-fade-in">
                    <p className="text-muted-foreground text-sm mb-2">
                      Test your knowledge with quizzes and demonstrate mastery through capstone projects.
                    </p>
                    {course.assessments?.map((assessment) => (
                      <div key={assessment.title} className="skill-card">
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            assessment.type === "quiz"
                              ? "bg-gradient-to-br from-skill-cyan/20 to-skill-cyan/5"
                              : assessment.type === "project"
                              ? "bg-gradient-to-br from-skill-purple/20 to-skill-purple/5"
                              : "bg-gradient-to-br from-emerald-100 to-emerald-50"
                          }`}>
                            {assessment.type === "quiz" ? (
                              <HelpCircle className="w-6 h-6 text-skill-cyan" />
                            ) : assessment.type === "project" ? (
                              <FolderKanban className="w-6 h-6 text-skill-purple" />
                            ) : (
                              <Users className="w-6 h-6 text-emerald-600" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-1">
                              <h3 className="font-semibold text-foreground">{assessment.title}</h3>
                              <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                assessment.type === "quiz"
                                  ? "bg-skill-cyan/10 text-skill-cyan"
                                  : assessment.type === "project"
                                  ? "bg-purple-100 text-skill-purple"
                                  : "bg-emerald-100 text-emerald-700"
                              }`}>
                                {assessment.type}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                              {assessment.description}
                            </p>

                            {/* Quiz details */}
                            {assessment.type === "quiz" && (
                              <div className="flex items-center gap-6 mb-4">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <ListChecks className="w-4 h-4 text-skill-cyan" />
                                  <span>{assessment.questions} questions</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <Trophy className="w-4 h-4 text-skill-orange" />
                                  <span>{assessment.passingScore}% to pass</span>
                                </div>
                              </div>
                            )}

                            {/* Project deliverables */}
                            {assessment.type === "project" && assessment.deliverables && (
                              <div className="mb-4">
                                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                                  Deliverables
                                </p>
                                <div className="space-y-2">
                                  {assessment.deliverables.map((deliverable) => (
                                    <div key={deliverable} className="flex items-start gap-2">
                                      <CheckCircle2 className="w-4 h-4 text-skill-cyan flex-shrink-0 mt-0.5" />
                                      <span className="text-sm text-foreground">{deliverable}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            <Button 
                              variant={assessment.type === "quiz" ? "accent" : "default"} 
                              size="sm" 
                              className="gap-1.5"
                              onClick={() => {
                                if (assessment.type === "quiz") {
                                  handleStartQuiz(assessment);
                                }
                              }}
                            >
                              {assessment.type === "quiz" ? (
                                <>
                                  <ClipboardCheck className="w-3.5 h-3.5" />
                                  Start Quiz
                                </>
                              ) : (
                                <>
                                  <FolderKanban className="w-3.5 h-3.5" />
                                  Start Project
                                </>
                              )}
                            </Button>
                            
                            {assessment.type === "project" && (
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="gap-1.5 relative"
                              >
                                <Upload className="w-3.5 h-3.5" />
                                {submissions[assessment.title] ? "Resubmit Project" : "Submit Project (PDF/DOCX)"}
                                <input 
                                  type="file" 
                                  className="absolute inset-0 opacity-0 cursor-pointer" 
                                  accept=".pdf,.docx"
                                  onChange={(e) => handleFileUpload(assessment.title, e)}
                                />
                              </Button>
                            )}
                          </div>
                          
                          {submissions[assessment.title] && assessment.type === "project" && (
                            <div className="mt-4 flex items-center gap-2 text-xs text-skill-cyan bg-skill-cyan/5 p-3 rounded-lg border border-skill-cyan/10">
                              <CheckCircle2 className="w-4 h-4" />
                              <span>Project Submitted: <strong>{submissions[assessment.title]}</strong></span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}

                    {!course.assessments && (
                      <div className="text-center py-12 text-muted-foreground">
                        <ClipboardCheck className="w-12 h-12 mx-auto mb-3 opacity-40" />
                        <p>Assessments will be available soon.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="skill-card sticky top-24">
                <h3 className="font-display text-xl font-semibold text-foreground mb-6">
                  Course Includes
                </h3>
                <div className="space-y-4 mb-6">
                  {[
                    { icon: <BookOpen className="w-5 h-5" />, text: `${totalLessonsFromCurriculum} lessons` },
                    { icon: <Clock className="w-5 h-5" />, text: course.duration + " of content" },
                    { icon: <Target className="w-5 h-5" />, text: `${course.tasks?.length ?? 0} hands-on tasks` },
                    { icon: <ClipboardCheck className="w-5 h-5" />, text: `${course.assessments?.length ?? 0} assessments` },
                    { icon: <Award className="w-5 h-5" />, text: "Certificate of completion" },
                    { icon: <Star className="w-5 h-5" />, text: "Lifetime access" },
                  ].map((item) => (
                    <div key={item.text} className="flex items-center gap-3 text-muted-foreground">
                      {item.icon}
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  variant={isEnrolled ? "outline" : "accent"} 
                  size="lg" 
                  className={cn("w-full mb-3", isEnrolled && "border-skill-cyan text-skill-cyan cursor-default")}
                  disabled={isEnrolled}
                  onClick={() => {
                    if (isAuthenticated) {
                      const enrollmentKey = `skillpath_enrolled_${course.id}`;
                      localStorage.setItem(enrollmentKey, "true");
                      setIsEnrolled(true);
                      toast({
                        variant: "success",
                        title: "Successfully Enrolled!",
                        description: `You have been enrolled in ${course.title}. Happy learning!`,
                      });
                    } else {
                      toast({
                        variant: "destructive",
                        title: "Login Required",
                        description: "Please login to enroll in this course.",
                      });
                      navigate("/login");
                    }
                  }}
                >
                  {isEnrolled ? (
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      Enrolled
                    </span>
                  ) : (
                    "Enroll Now — Free"
                  )}
                </Button>
                <p className="text-center text-sm text-muted-foreground">
                  30-day money-back guarantee
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiz Modal */}
      {activeQuiz && (
        <QuizPlayer
          title={activeQuiz.title}
          questions={activeQuiz.questions}
          passingScore={activeQuiz.passingScore}
          onClose={() => setActiveQuiz(null)}
        />
      )}

      {/* Lesson Content Modal */}
      {activeLesson && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-scale-in">
            <div className="p-6 border-b border-border flex items-center justify-between bg-muted/30">
              <h3 className="font-display text-xl font-bold text-foreground">{activeLesson.title}</h3>
              <Button variant="ghost" size="icon" onClick={() => setActiveLesson(null)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="p-8 overflow-y-auto">
              {activeLesson.content ? (
                <div className="prose prose-skill max-w-none">
                  <div className="whitespace-pre-wrap text-foreground leading-relaxed">
                    {activeLesson.content}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <FileText className="w-12 h-12 mx-auto mb-3 opacity-40" />
                  <p>No text content available for this lesson.</p>
                </div>
              )}
            </div>
            <div className="p-6 border-t border-border flex justify-end bg-muted/30">
              <Button variant="accent" onClick={() => setActiveLesson(null)}>
                Close Lesson
              </Button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default CourseDetail;
