import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Target, 
  Users, 
  Award, 
  Lightbulb, 
  Heart,
  ArrowRight
} from "lucide-react";

const About = () => {
  const team = [
    { name: "Dr. Sarah Chen", role: "CEO & Founder", image: "SC" },
    { name: "James Rodriguez", role: "Head of Curriculum", image: "JR" },
    { name: "Emily Watson", role: "Lead Instructor", image: "EW" },
    { name: "David Park", role: "CTO", image: "DP" },
  ];

  const values = [
    { icon: <Target className="w-6 h-6" />, title: "Mission-Driven", desc: "Democratizing quality coding education for everyone, everywhere." },
    { icon: <Users className="w-6 h-6" />, title: "Community First", desc: "Building a supportive community of learners and mentors." },
    { icon: <Lightbulb className="w-6 h-6" />, title: "Innovation", desc: "Continuously improving our platform with cutting-edge technology." },
    { icon: <Heart className="w-6 h-6" />, title: "Learner Success", desc: "Your success is our success. We're here to help you grow." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-hero hero-pattern">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            About <span className="text-gradient">SkillPath</span>
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            We're on a mission to revolutionize coding education through personalized, 
            AI-powered learning experiences.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  SkillPathPlatform was born from a simple observation: traditional coding education 
                  wasn't working for most learners. Static content, lack of personalization, and 
                  limited real-world practice left many aspiring developers frustrated and stuck.
                </p>
                <p>
                  Founded in 2024, we set out to create a learning platform that adapts to each 
                  individual learner. Using AI-powered personalization, interactive coding environments, 
                  and real-world projects, we've helped over 15,000 learners transform their careers.
                </p>
                <p>
                  Today, we offer 500+ courses in programming, web development, data science, and more. 
                  Our community spans 100+ countries, united by a shared passion for learning.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="skill-card text-center">
                <div className="font-display text-4xl font-bold text-skill-cyan mb-2">15K+</div>
                <div className="text-muted-foreground">Active Learners</div>
              </div>
              <div className="skill-card text-center">
                <div className="font-display text-4xl font-bold text-skill-orange mb-2">500+</div>
                <div className="text-muted-foreground">Expert Courses</div>
              </div>
              <div className="skill-card text-center">
                <div className="font-display text-4xl font-bold text-skill-purple mb-2">100+</div>
                <div className="text-muted-foreground">Countries</div>
              </div>
              <div className="skill-card text-center">
                <div className="font-display text-4xl font-bold text-skill-success mb-2">95%</div>
                <div className="text-muted-foreground">Completion Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              Our Values
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              These core values guide everything we do at SkillPath.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="skill-card text-center">
                <div className="feature-icon mx-auto mb-4 text-white">
                  {value.icon}
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Industry experts passionate about education and technology.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-skill-cyan to-skill-cyan-glow flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-glow-cyan">
                  {member.image}
                </div>
                <h3 className="font-display font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Join thousands of learners who are already transforming their careers with SkillPath.
          </p>
          <Link to="/signup">
            <Button variant="cta" size="xl" className="gap-2">
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
