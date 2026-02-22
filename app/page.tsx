import { Github, Mail, Phone, MapPin, ExternalLink, Download } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-2">
            <span className="font-serif text-xl font-semibold">IC</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#about"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              About
            </a>
            <a
              href="#skills"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Skills
            </a>
            <a
              href="#projects"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Projects
            </a>
            <a
              href="#experience"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Experience
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" asChild>
              <a href="#cv" className="gap-2">
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">CV</span>
              </a>
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative">
        {/* Hero Section */}
        <section className="relative space-y-8 py-24 md:py-32 animate-in fade-in duration-1000 overflow-hidden">
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: `url('/images/programming-20aesthetic-20-f0-9f-92-bb-f0-9f-96-a4.jpg')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "blur(2px)",
            }}
          />
          <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary/40 via-primary/20 to-background/90" />
          <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-background/50 to-background" />

          <div className="container max-w-5xl mx-auto px-6 relative z-10 space-y-6">
            <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-700">
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-balance leading-tight text-white drop-shadow-lg">
                Iyizire Corail
              </h1>
              <p className="text-xl md:text-2xl text-white/90 font-light text-balance drop-shadow-md">
                Software Developer & Creative Technologist
              </p>
            </div>

            <p className="text-lg leading-relaxed text-white/80 max-w-3xl text-balance animate-in slide-in-from-bottom-5 duration-700 delay-150 drop-shadow-md">
              I'm a creative technologist who loves turning ideas into reality through code. From building full-stack
              web applications to creating engaging content, I bring a unique blend of technical expertise and creative
              vision to every project.{" "}
              <span className="font-semibold text-white bg-primary/40 px-2 py-1 rounded backdrop-blur-sm">
                Coding since age 8
              </span>
              , I've developed a deep passion for solving problems and crafting experiences that make a difference.
            </p>

            <div className="flex flex-wrap gap-4 pt-4 animate-in slide-in-from-bottom-6 duration-700 delay-300">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 hover:scale-105 transition-transform shadow-lg"
              >
                <a href="#contact">Get in Touch</a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="hover:scale-105 transition-transform bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
              >
                <a href="#cv" className="gap-2">
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="hover:scale-105 transition-transform bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
              >
                <a href="#projects" className="gap-2">
                  View Projects <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 pt-6 text-sm text-white/70 animate-in slide-in-from-bottom-7 duration-700 delay-500">
              <div className="flex items-center gap-2 hover:text-white transition-colors">
                <MapPin className="h-4 w-4" />
                <span>Kigali, Rwanda</span>
              </div>
              <div className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="h-4 w-4" />
                <span>+250 795 108 875</span>
              </div>
              <div className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="h-4 w-4" />
                <a href="mailto:iyizirecorail@gmail.com" className="hover:text-white transition-colors">
                  iyizirecorail@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2 hover:text-white transition-colors">
                <Github className="h-4 w-4" />
                <a
                  href="https://github.com/coraill"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Iyizireee
                </a>
              </div>
            </div>
            </div>
          </section>

          {/* BahoTech Project Section */}
          <section className="space-y-8 py-16">
            <div className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-serif font-bold">Featured Project: BahoTech</h3>
            </div>
            <Card className="border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl">BahoTech - Assistive Technology for Disabilities</CardTitle>
                <p className="text-sm text-muted-foreground mt-2">Innovative technology solutions to help people with disabilities</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-primary">Current Technology:</h4>
                    <p className="text-sm text-muted-foreground">
                      Smart Blind Sticks - Advanced assistive technology using sensors and AI to help visually impaired individuals navigate safely and independently.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-primary">Coming Soon:</h4>
                    <p className="text-sm text-muted-foreground">
                      Sign Language Bracelet Translator - A wearable device that translates sign language into spoken and written text, breaking communication barriers for the deaf and hard of hearing community.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-4">
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">Accessibility</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">AI</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">Hardware</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">Wearables</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">Impact Tech</span>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Contact Section */}
          <section id="contact" className="space-y-8 pb-16">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-serif font-bold">Let's Work Together</h2>
              <p className="text-lg text-muted-foreground max-w-2xl text-balance">
                I'm currently available for freelance work and collaborations. Whether you need a website, creative
                content, or technical solutions, let's connect.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-border/50 hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 hover:text-primary transition-colors group">
                      <Mail className="h-5 w-5 text-primary mt-0.5 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="text-sm font-medium">Email</p>
                        <a
                          href="mailto:iyizirecorail@gmail.com"
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          iyizirecorail@gmail.com
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 hover:text-primary transition-colors group">
                      <Phone className="h-5 w-5 text-primary mt-0.5 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="text-sm font-medium">Phone</p>
                        <a
                          href="tel:+250795108875"
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          +250 795 108 875
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 hover:text-primary transition-colors group">
                      <MapPin className="h-5 w-5 text-primary mt-0.5 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="text-sm font-medium">Location</p>
                        <p className="text-sm text-muted-foreground">Kigali, Rwanda</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 hover:text-primary transition-colors group">
                      <Github className="h-5 w-5 text-primary mt-0.5 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="text-sm font-medium">GitHub</p>
                      <a
                        href="https://github.com/coraill"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        @coraill
                      </a>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg">Quick Connect</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Ready to start a project or have a question? Reach out through any of these channels.
                  </p>
                  <div className="flex flex-col gap-3">
                    <Button asChild className="w-full hover:scale-105 transition-transform">
                      <a href="mailto:iyizirecorail@gmail.com" className="gap-2">
                        <Mail className="h-4 w-4" />
                        Send Email
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="w-full hover:scale-105 transition-transform bg-transparent"
                    >
                      <a
                        href="https://github.com/coraill"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gap-2"
                      >
                        <Github className="h-4 w-4" />
                        View GitHub
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-background/95 backdrop-blur">
        <div className="container max-w-5xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© 2025 Iyizire Corail. All rights reserved.</p>
            <div className="flex gap-6">
              <a
                href="https://github.com/coraill"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                GitHub
              </a>
              <a
                href="mailto:iyizirecorail@gmail.com"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
