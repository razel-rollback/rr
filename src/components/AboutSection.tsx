import profileImg from "@/assets/dp.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="section-panel py-24 px-6 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <p className="font-mono text-primary text-sm">{"// About Me"}</p>
            <h2 className="text-3xl md:text-4xl font-bold font-mono text-foreground">
              Exploring the Future of Software<span className="text-primary">_</span>
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                I'm an aspiring Software Engineer passionate about building web applications and learning modern technologies. I work primarily with Laravel, ASP.NET, SQL, and Git, with a strong interest in full-stack development.
              </p>
              <p>
                I enjoy solving problems through code, exploring new tools, and continuously improving my craft as a developer. My goal is to create scalable software solutions, contribute to meaningful projects, and keep growing through learning and experience.
              </p>
            </div>
          </div>

          <div className="relative animate-scale-in flex justify-center" style={{ animationDelay: "0.3s" }}>
            <div className="w-72 aspect-square rounded-2xl overflow-hidden border-2 border-primary/20 card-shadow">
              <img
                src={profileImg}
                alt="Razel Rollback"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-primary/10 rounded-full blur-2xl" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
