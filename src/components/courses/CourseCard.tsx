import { Link } from "react-router-dom";
import { Clock, Users, Star, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface CurriculumLesson {
  title: string;
  duration: string;
  type: "video" | "reading" | "exercise";
  content?: string;
}

export interface CurriculumModule {
  title: string;
  duration: string;
  lessons: CurriculumLesson[];
  content?: string;
}

export interface CourseTask {
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  estimatedTime: string;
  skills: string[];
  content?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number; // index into options
  explanation: string;
}

export interface CourseAssessment {
  title: string;
  type: "quiz" | "project" | "peer-review";
  description: string;
  questions?: number;
  passingScore?: number;
  deliverables?: string[];
  quizQuestions?: QuizQuestion[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  image: string;
  level: "beginner" | "intermediate" | "advanced";
  duration: string;
  lessons: number;
  students: number;
  rating: number;
  instructor: string;
  category: string;
  curriculum?: CurriculumModule[];
  tasks?: CourseTask[];
  assessments?: CourseAssessment[];
}

interface CourseCardProps {
  course: Course;
}

const CourseCard = ({ course }: CourseCardProps) => {
  const levelStyles = {
    beginner: "badge-beginner",
    intermediate: "badge-intermediate",
    advanced: "badge-advanced",
  };

  const levelLabels = {
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
  };

  return (
    <div className="skill-card group overflow-hidden">
      {/* Image */}
      <div className="relative -mx-6 -mt-6 mb-4 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <span className={`badge-level ${levelStyles[course.level]}`}>
            {levelLabels[course.level]}
          </span>
        </div>
        <div className="absolute top-3 right-3 bg-skill-navy/80 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs font-medium flex items-center gap-1">
          <Star className="w-3 h-3 text-skill-orange fill-skill-orange" />
          {course.rating}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-skill-cyan uppercase tracking-wider">
          {course.category}
        </p>
        <h3 className="font-display text-lg font-semibold text-foreground line-clamp-2 group-hover:text-skill-cyan transition-colors">
          {course.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {course.description}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" />
            {course.lessons} lessons
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            {course.students.toLocaleString()}
          </span>
        </div>

        {/* Instructor */}
        <div className="pt-3 border-t border-border flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            by <span className="text-foreground font-medium">{course.instructor}</span>
          </span>
          <Link to={`/courses/${course.id}`}>
            <Button variant="ghost" size="sm" className="text-skill-cyan hover:text-skill-cyan">
              View Course →
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
