import { BookOpen, Clock, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export interface EnrolledCourse {
  id: string;
  title: string;
  image: string;
  progress: number;
  completedLessons: number;
  totalLessons: number;
  lastAccessed: string;
  category: string;
}

interface ProgressCardProps {
  course: EnrolledCourse;
}

const ProgressCard = ({ course }: ProgressCardProps) => {
  const isComplete = course.progress === 100;

  return (
    <div className="skill-card flex flex-col sm:flex-row gap-4">
      {/* Image */}
      <div className="relative w-full sm:w-40 h-32 sm:h-28 flex-shrink-0 rounded-lg overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        {isComplete && (
          <div className="absolute inset-0 bg-skill-success/90 flex items-center justify-center">
            <Trophy className="w-8 h-8 text-white" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs font-medium text-skill-cyan uppercase tracking-wider mb-1">
            {course.category}
          </p>
          <h3 className="font-display text-base font-semibold text-foreground mb-2">
            {course.title}
          </h3>
          
          {/* Progress Bar */}
          <div className="mb-2">
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
              <span>{course.completedLessons}/{course.totalLessons} lessons</span>
              <span className="font-medium text-foreground">{course.progress}%</span>
            </div>
            <div className="progress-track">
              <div 
                className={`progress-fill ${isComplete ? 'bg-skill-success' : ''}`}
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            Last accessed: {course.lastAccessed}
          </span>
          <Link to={`/courses/${course.id}`}>
            <Button 
              variant={isComplete ? "outline" : "accent"} 
              size="sm"
            >
              {isComplete ? "View Certificate" : "Continue"}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProgressCard;
