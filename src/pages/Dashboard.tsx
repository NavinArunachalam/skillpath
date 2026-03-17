import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProgressCard from "@/components/dashboard/ProgressCard";
import { Button } from "@/components/ui/button";
import { courses, userStats } from "@/data/courses";
import { useAuth } from "@/components/auth/AuthContext";
import { 
  BookOpen, 
  Trophy, 
  Flame, 
  Clock, 
  Star,
  ArrowRight,
  Award,
  Target
} from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();
  const [enrolledCoursesList, setEnrolledCoursesList] = useState<any[]>([]);

  useEffect(() => {
    // Fetch all enrolled courses from localStorage
    const enrolledIds = courses
      .map(c => c.id)
      .filter(id => localStorage.getItem(`skillpath_enrolled_${id}`) === "true");
    
    // Map IDs to course objects with additional progress data
    const list = enrolledIds.map(id => {
      const course = courses.find(c => c.id === id);
      return {
        ...course,
        progress: Math.floor(Math.random() * 40), // Mock progress for now
        completedLessons: 0,
        totalLessons: course?.lessons || 0,
        lastAccessed: "Recently",
      };
    });
    
    setEnrolledCoursesList(list);
  }, []);

  const stats = [
    { 
      icon: <BookOpen className="w-5 h-5" />, 
      label: "Enrolled Courses", 
      value: enrolledCoursesList.length || userStats.totalCourses,
      color: "text-skill-cyan",
      bgColor: "bg-skill-cyan/10"
    },
    { 
      icon: <Trophy className="w-5 h-5" />, 
      label: "Completed", 
      value: userStats.completedCourses,
      color: "text-skill-success",
      bgColor: "bg-skill-success/10"
    },
    { 
      icon: <Award className="w-5 h-5" />, 
      label: "Certificates", 
      value: userStats.certificatesEarned,
      color: "text-skill-purple",
      bgColor: "bg-skill-purple/10"
    },
    { 
      icon: <Flame className="w-5 h-5" />, 
      label: "Day Streak", 
      value: userStats.currentStreak,
      color: "text-skill-orange",
      bgColor: "bg-skill-orange/10"
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-display text-3xl font-bold text-foreground mb-2">
              Welcome back, <span className="text-skill-cyan">{user?.name || "Learner"}</span>! 👋
            </h1>
            <p className="text-muted-foreground">
              Continue where you left off and track your learning progress.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {stats.map((stat) => (
              <div key={stat.label} className="skill-card flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center ${stat.color}`}>
                  {stat.icon}
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Continue Learning */}
              <section>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    Continue Learning
                  </h2>
                  <Link to="/progress">
                    <Button variant="ghost" size="sm" className="text-skill-cyan gap-1">
                      View All
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>

                <div className="space-y-4">
                  {enrolledCoursesList.length > 0 ? (
                    enrolledCoursesList.map((course) => (
                      <ProgressCard key={course.id} course={course} />
                    ))
                  ) : (
                    <div className="skill-card text-center py-12">
                      <BookOpen className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-20" />
                      <p className="text-muted-foreground mb-4">You haven't enrolled in any courses yet.</p>
                      <Link to="/courses">
                        <Button variant="accent">Explore Courses</Button>
                      </Link>
                    </div>
                  )}
                </div>
              </section>

              {/* Recommended */}
              <section>
                <h2 className="font-display text-xl font-semibold text-foreground mb-6">
                  Recommended for You
                </h2>
                <div className="skill-card">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <img 
                      src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80" 
                      alt="Node.js Course"
                      className="w-full sm:w-40 h-32 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <span className="badge-level badge-intermediate mb-2 inline-block">
                        Intermediate
                      </span>
                      <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                        Node.js Backend Development
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Build scalable REST APIs and server-side applications with Node.js and Express.
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            7 weeks
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 text-skill-orange fill-skill-orange" />
                            4.7
                          </span>
                        </div>
                        <Link to="/courses/nodejs-backend">
                          <Button variant="accent" size="sm">
                            Enroll Now
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Learning Goal */}
              <div className="skill-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-skill-orange/10 flex items-center justify-center text-skill-orange">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground">Daily Goal</h3>
                    <p className="text-xs text-muted-foreground">Learn 30 min/day</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Today's progress</span>
                    <span className="font-medium text-foreground">18/30 min</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: '60%' }} />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  🔥 Keep going! 12 more minutes to reach your daily goal.
                </p>
              </div>

              {/* Achievements */}
              <div className="skill-card">
                <h3 className="font-display font-semibold text-foreground mb-4">
                  Recent Achievements
                </h3>
                <div className="space-y-3">
                  {[
                    { icon: "🏆", title: "First Certificate", desc: "Completed JavaScript course" },
                    { icon: "🔥", title: "7-Day Streak", desc: "Learning consistently" },
                    { icon: "⭐", title: "Fast Learner", desc: "Completed 10 lessons in a day" },
                  ].map((achievement) => (
                    <div key={achievement.title} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                      <span className="text-2xl">{achievement.icon}</span>
                      <div>
                        <div className="font-medium text-foreground text-sm">{achievement.title}</div>
                        <div className="text-xs text-muted-foreground">{achievement.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <Link to="/achievements" className="block mt-4">
                  <Button variant="outline" className="w-full" size="sm">
                    View All Achievements
                  </Button>
                </Link>
              </div>

              {/* Quick Links */}
              <div className="skill-card">
                <h3 className="font-display font-semibold text-foreground mb-4">
                  Quick Links
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <Link to="/certificates">
                    <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                      <Award className="w-4 h-4" />
                      Certificates
                    </Button>
                  </Link>
                  <Link to="/profile">
                    <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                      <Target className="w-4 h-4" />
                      Profile
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
