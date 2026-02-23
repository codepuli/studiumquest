import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { FadeInSection } from "@/hooks/use-fade-in";
import { Globe, Compass, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const RegistrationForm = () => {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    studentName: "",
    age: "",
    className: "",
    parentName: "",
    email: "",
    phone: "",
    schoolName: "",
    program: "explorers",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No backend — just show success
    setSubmitted(true);
    toast({
      title: "Registration received!",
      description: "We'll get back to you soon. Thank you!",
    });
  };

  if (submitted) {
    return (
      <section id="register" className="py-24 dot-grid">
        <div className="container mx-auto px-4">
          <FadeInSection className="max-w-xl mx-auto bento-box text-center py-16">
            <CheckCircle className="h-16 w-16 text-explorer mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-foreground mb-2">Thank You!</h3>
            <p className="text-muted-foreground">
              Your registration has been submitted. Our Quest Guide will reach out to you shortly.
            </p>
            <Button
              className="mt-8 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              onClick={() => setSubmitted(false)}
            >
              Register Another Student
            </Button>
          </FadeInSection>
        </div>
      </section>
    );
  }

  return (
    <section id="register" className="py-24 dot-grid">
      <div className="container mx-auto px-4">
        <FadeInSection className="text-center mb-12">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
            Enroll Now
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Register for 2026
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Fill in the details below and our Quest Guide will get in touch with next steps.
          </p>
        </FadeInSection>

        <FadeInSection className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="bento-box space-y-6">
            {/* Program Selection */}
            <div className="space-y-3">
              <Label className="text-foreground font-semibold">Select Program</Label>
              <RadioGroup
                value={form.program}
                onValueChange={(val) => setForm((prev) => ({ ...prev, program: val }))}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <label
                  htmlFor="explorers"
                  className={`flex items-center gap-3 bento-box cursor-pointer transition-all ${
                    form.program === "explorers"
                      ? "border-explorer ring-2 ring-explorer/30 bg-explorer-light/50"
                      : "hover:border-explorer/40"
                  }`}
                >
                  <RadioGroupItem value="explorers" id="explorers" className="sr-only" />
                  <div className="w-10 h-10 rounded-xl bg-explorer/15 flex items-center justify-center shrink-0">
                    <Globe className="h-5 w-5 text-explorer" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">Little Explorers</p>
                    <p className="text-xs text-muted-foreground">Nursery & KG</p>
                  </div>
                </label>

                <label
                  htmlFor="voyagers"
                  className={`flex items-center gap-3 bento-box cursor-pointer transition-all ${
                    form.program === "voyagers"
                      ? "border-voyager ring-2 ring-voyager/30 bg-voyager-light/50"
                      : "hover:border-voyager/40"
                  }`}
                >
                  <RadioGroupItem value="voyagers" id="voyagers" className="sr-only" />
                  <div className="w-10 h-10 rounded-xl bg-voyager/15 flex items-center justify-center shrink-0">
                    <Compass className="h-5 w-5 text-voyager" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">Studium Voyagers</p>
                    <p className="text-xs text-muted-foreground">Grade 1 to 5</p>
                  </div>
                </label>
              </RadioGroup>
            </div>

            {/* Student Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="studentName" className="text-foreground">Student's Name</Label>
                <Input
                  id="studentName"
                  name="studentName"
                  placeholder="Full name"
                  value={form.studentName}
                  onChange={handleChange}
                  required
                  maxLength={100}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age" className="text-foreground">Age</Label>
                <Input
                  id="age"
                  name="age"
                  type="number"
                  placeholder="e.g. 6"
                  min={3}
                  max={12}
                  value={form.age}
                  onChange={handleChange}
                  required
                  className="rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="className" className="text-foreground">Class / Grade</Label>
                <Input
                  id="className"
                  name="className"
                  placeholder="e.g. KG, Grade 2"
                  value={form.className}
                  onChange={handleChange}
                  required
                  maxLength={50}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="schoolName" className="text-foreground">School Name</Label>
                <Input
                  id="schoolName"
                  name="schoolName"
                  placeholder="School name"
                  value={form.schoolName}
                  onChange={handleChange}
                  required
                  maxLength={150}
                  className="rounded-xl"
                />
              </div>
            </div>

            {/* Parent Details */}
            <div className="space-y-2">
              <Label htmlFor="parentName" className="text-foreground">Parent's Name</Label>
              <Input
                id="parentName"
                name="parentName"
                placeholder="Full name"
                value={form.parentName}
                onChange={handleChange}
                required
                maxLength={100}
                className="rounded-xl"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="parent@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  maxLength={255}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-foreground">Phone Number</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  maxLength={15}
                  className="rounded-xl"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-12 text-base"
            >
              Submit Registration
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              By registering, you agree to be contacted by the Studium Quest team.
            </p>
          </form>
        </FadeInSection>
      </div>
    </section>
  );
};

export default RegistrationForm;
