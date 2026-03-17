import { Link } from "react-router-dom";
import { useAuth } from "@/components/auth/AuthContext";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CourseCard from "@/components/courses/CourseCard";
import { courses } from "@/data/courses";
import { 
  Code2, 
  Brain, 
  Users, 
  Trophy, 
  Play, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Target,
  Zap,
  BookOpen,
  Award
} from "lucide-react";

const Index = () => {
  const { isAuthenticated } = useAuth();
  const features = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "Interactive Code Editor",
      description: "Real-time syntax highlighting, instant error detection, and smart suggestions for efficient practice."
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI-Powered Learning",
      description: "Personalized curriculum that adapts to your skill level and learning pace for optimal progress."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Instant Feedback",
      description: "Automated testing, performance metrics, and detailed error reports for rapid improvement."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Collaborative Learning",
      description: "Engage in pair programming, code reviews, and peer mentoring to grow together."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Progress Tracking",
      description: "Visualize your journey with detailed analytics, earn skill badges, and achieve milestones."
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "E-Certificates",
      description: "Professional certificates upon completion, shareable on LinkedIn and professional portfolios."
    },
  ];

  const stats = [
    { value: "50+", label: "Programming Languages" },
    { value: "15K+", label: "Active Learners" },
    { value: "500+", label: "Expert Courses" },
    { value: "95%", label: "Completion Rate" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-hero hero-pattern overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-skill-cyan/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-skill-orange/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
              <Sparkles className="w-4 h-4 text-skill-cyan" />
              <span className="text-sm text-white/90">AI-Powered Learning Platform</span>
            </div>

            {/* Main heading */}
            <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Upgrade Your Skills
              <br />
              <span className="text-gradient">Learn Anytime, Anywhere</span>
            </h1>

            <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              Master programming with interactive lessons, real-world projects, and personalized 
              AI-driven learning paths. From beginner to expert, we've got you covered.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link to={isAuthenticated ? "/dashboard" : "/signup"}>
                <Button variant="cta" size="xl" className="gap-2">
                  {isAuthenticated ? "Go to Dashboard" : "Start Learning Free"}
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/courses">
                <Button variant="hero-outline" size="xl" className="gap-2">
                  <Play className="w-5 h-5" />
                  Explore Courses
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-display text-3xl md:text-4xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/60">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Revolutionary Features for
              <span className="text-skill-cyan"> Modern Learning</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              SkillPathPlatform is packed with cutting-edge tools designed to make learning 
              to code effective, engaging, and personalized.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={feature.title} 
                className="skill-card group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="feature-icon mb-4 text-white">
                  {feature.icon}
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 lg:py-32 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                Popular Courses
              </h2>
              <p className="text-muted-foreground">
                Start your coding journey with our most loved courses
              </p>
            </div>
            <Link to="/courses">
              <Button variant="outline" className="gap-2">
                View All Courses
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.slice(0, 6).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Why Choose
                <span className="text-skill-cyan"> SkillPath</span>?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We're not just another coding platform. We're revolutionizing how people 
                learn to code with personalized, AI-powered education.
              </p>

              <div className="space-y-6">
                {[
                  "Adaptive learning paths tailored to your goals",
                  "Real-world projects to build your portfolio",
                  "24/7 support from our community and mentors",
                  "Industry-recognized certificates",
                  "Career guidance and job placement support",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-skill-cyan flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <Link to={isAuthenticated ? "/dashboard" : "/signup"} className="inline-block mt-10">
                <Button variant="accent" size="lg" className="gap-2">
                  {isAuthenticated ? "Resume Learning" : "Get Started Today"}
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-skill-cyan/20 to-skill-orange/20 rounded-3xl blur-2xl" />
              <div className="relative bg-card rounded-2xl p-8 shadow-skill-card">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-muted rounded-xl p-6 text-center">
                    <BookOpen className="w-10 h-10 text-skill-cyan mx-auto mb-3" />
                    <div className="font-display text-2xl font-bold text-foreground">500+</div>
                    <div className="text-sm text-muted-foreground">Courses</div>
                  </div>
                  <div className="bg-muted rounded-xl p-6 text-center">
                    <Users className="w-10 h-10 text-skill-orange mx-auto mb-3" />
                    <div className="font-display text-2xl font-bold text-foreground">15K+</div>
                    <div className="text-sm text-muted-foreground">Students</div>
                  </div>
                  <div className="bg-muted rounded-xl p-6 text-center">
                    <Award className="w-10 h-10 text-skill-purple mx-auto mb-3" />
                    <div className="font-display text-2xl font-bold text-foreground">10K+</div>
                    <div className="text-sm text-muted-foreground">Certificates</div>
                  </div>
                  <div className="bg-muted rounded-xl p-6 text-center">
                    <Trophy className="w-10 h-10 text-skill-success mx-auto mb-3" />
                    <div className="font-display text-2xl font-bold text-foreground">95%</div>
                    <div className="text-sm text-muted-foreground">Success Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Start Your
            <span className="text-gradient"> Coding Journey</span>?
          </h2>
          <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto">
            Join thousands of learners who have transformed their careers with SkillPathPlatform. 
            Start learning for free today.
          </p>
          <Link to={isAuthenticated ? "/dashboard" : "/signup"}>
            <Button variant="cta" size="xl" className="gap-2">
              {isAuthenticated ? "Explore My Dashboard" : "Start Learning Free"}
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
