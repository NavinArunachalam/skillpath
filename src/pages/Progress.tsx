import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProgressCard from "@/components/dashboard/ProgressCard";
import { enrolledCourses, userStats } from "@/data/courses";
import { Target, TrendingUp, Clock, BookOpen } from "lucide-react";

const Progress = () => {
  const totalProgress = Math.round(
    enrolledCourses.reduce((acc, course) => acc + course.progress, 0) / enrolledCourses.length
  );

  const completedCourses = enrolledCourses.filter(c => c.progress === 100).length;
  const inProgressCourses = enrolledCourses.filter(c => c.progress < 100).length;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-10">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
              Your Learning <span className="text-skill-cyan">Progress</span>
            </h1>
            <p className="text-muted-foreground">
              Track your courses, completed lessons, and overall learning journey.
            </p>
          </div>

          {/* Overview Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            <div className="skill-card text-center">
              <div className="w-12 h-12 rounded-xl bg-skill-cyan/10 flex items-center justify-center text-skill-cyan mx-auto mb-3">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div className="font-display text-3xl font-bold text-foreground mb-1">
                {totalProgress}%
              </div>
              <div className="text-sm text-muted-foreground">Overall Progress</div>
            </div>
            <div className="skill-card text-center">
              <div className="w-12 h-12 rounded-xl bg-skill-success/10 flex items-center justify-center text-skill-success mx-auto mb-3">
                <Target className="w-6 h-6" />
              </div>
              <div className="font-display text-3xl font-bold text-foreground mb-1">
                {completedCourses}
              </div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </div>
            <div className="skill-card text-center">
              <div className="w-12 h-12 rounded-xl bg-skill-orange/10 flex items-center justify-center text-skill-orange mx-auto mb-3">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="font-display text-3xl font-bold text-foreground mb-1">
                {inProgressCourses}
              </div>
              <div className="text-sm text-muted-foreground">In Progress</div>
            </div>
            <div className="skill-card text-center">
              <div className="w-12 h-12 rounded-xl bg-skill-purple/10 flex items-center justify-center text-skill-purple mx-auto mb-3">
                <Clock className="w-6 h-6" />
              </div>
              <div className="font-display text-3xl font-bold text-foreground mb-1">
                {userStats.hoursLearned}h
              </div>
              <div className="text-sm text-muted-foreground">Hours Learned</div>
            </div>
          </div>

          {/* Course List */}
          <div>
            <h2 className="font-display text-xl font-semibold text-foreground mb-6">
              All Enrolled Courses
            </h2>
            <div className="space-y-4">
              {enrolledCourses.map((course) => (
                <ProgressCard key={course.id} course={course} />
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Progress;
