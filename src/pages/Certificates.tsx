import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Award, Download, Share2, Calendar, CheckCircle2 } from "lucide-react";

const Certificates = () => {
  const certificates = [
    {
      id: "cert-js-2024",
      courseName: "JavaScript: The Complete Guide",
      completedDate: "January 15, 2024",
      instructor: "Emily Watson",
      credential: "SKILL-JS-2024-0123",
      image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 rounded-2xl bg-skill-cyan/10 flex items-center justify-center text-skill-cyan mx-auto mb-4">
              <Award className="w-8 h-8" />
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
              Your <span className="text-skill-cyan">Certificates</span>
            </h1>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Showcase your achievements. These certificates verify your skills and can be shared on LinkedIn.
            </p>
          </div>

          {/* Certificates Grid */}
          {certificates.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {certificates.map((cert) => (
                <div key={cert.id} className="skill-card overflow-hidden">
                  {/* Certificate Preview */}
                  <div className="relative -mx-6 -mt-6 mb-6 bg-gradient-hero p-6">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                      <div className="text-center">
                        <Award className="w-12 h-12 text-skill-cyan mx-auto mb-3" />
                        <h3 className="font-display text-lg font-bold text-white mb-1">
                          Certificate of Completion
                        </h3>
                        <p className="text-white/70 text-sm">{cert.courseName}</p>
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-display font-semibold text-foreground mb-1">
                        {cert.courseName}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Instructor: {cert.instructor}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      Completed: {cert.completedDate}
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-skill-success" />
                      Credential ID: {cert.credential}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-4 border-t border-border">
                      <Button variant="accent" size="sm" className="flex-1 gap-2">
                        <Download className="w-4 h-4" />
                        Download
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 gap-2">
                        <Share2 className="w-4 h-4" />
                        Share
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                No certificates yet
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Complete a course to earn your first certificate. 
                Certificates can be shared on LinkedIn to showcase your skills.
              </p>
              <Link to="/courses">
                <Button variant="accent">Browse Courses</Button>
              </Link>
            </div>
          )}

          {/* Earn More Section */}
          {certificates.length > 0 && (
            <div className="mt-16 text-center">
              <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                Earn More Certificates
              </h2>
              <p className="text-muted-foreground mb-6">
                Complete more courses to expand your skill portfolio
              </p>
              <Link to="/courses">
                <Button variant="outline" size="lg">
                  Explore More Courses
                </Button>
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Certificates;
