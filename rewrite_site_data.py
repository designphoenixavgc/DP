import re

with open('src/lib/site-data.ts', 'r') as f:
    content = f.read()

# Replace STUDIO object
content = re.sub(
    r'export const STUDIO = \{.*?\};',
    '''export const STUDIO = {
  name: "DesignPhoenix",
  tagline: "Leading Creative Education Institute",
  email: "designphoenixavgc@gmail.com",
  phone: "+91 9344945250",
  whatsapp: "https://wa.me/919344945250",
  address: "Hosur, Tamil Nadu",
};''',
    content,
    flags=re.DOTALL
)

# Replace Stats
content = re.sub(
    r'export const stats = \[.*?\];',
    '''export const stats = [
  { value: 5000, suffix: "+", label: "Students Trained" },
  { value: 98, suffix: "%", label: "Placement Rate" },
  { value: 150, suffix: "+", label: "Partner Companies" },
  { value: 15, suffix: "L+", label: "Avg Package (₹)" },
  { value: 500, suffix: "+", label: "Live Projects" }
];''',
    content,
    flags=re.DOTALL
)

# Update Values
content = re.sub(
    r'export const values = \[.*?\];',
    '''export const values = [
  { title: "Live Projects with Real Companies", body: "Work on cutting-edge skills with hands-on training and live projects from industry partners." },
  { title: "Industry Expert Mentors", body: "Learn directly from working professionals shaping the future of digital entertainment." },
  { title: "Guaranteed Job Placement", body: "Get personalized career guidance, interview preparation, and direct connections with hiring partners." },
  { title: "AI-Powered Services", body: "Next-generation learning with intelligent systems and adaptive curriculum powered by machine intelligence." },
  { title: "Internationally Recognized", body: "ISO 9001:2015 Certified and NSDC Approved Courses." }
];''',
    content,
    flags=re.DOTALL
)

# Update Testimonials
content = re.sub(
    r'export const testimonials = \[.*?\];',
    '''export const testimonials = [
  {
    name: "Aarav Sharma",
    course: "UI/UX Design",
    outcome: "Product Designer @ TechCorp",
    quote: "DesignPhoenix completely transformed my career. Their practical approach with real industry projects gave me the confidence and skills I needed to land my dream job.",
  },
  {
    name: "Priya Patel",
    course: "Animation & VFX",
    outcome: "3D Animator @ Studio X",
    quote: "The motion graphics course was life-changing. I now work with 50+ international clients and have built a successful freelance business.",
  },
  {
    name: "Rahul Verma",
    course: "Game Development",
    outcome: "Game Developer @ PlayQuest",
    quote: "I shipped something. That single fact changed every conversation I had with studios.",
  }
];''',
    content,
    flags=re.DOTALL
)

with open('src/lib/site-data.ts', 'w') as f:
    f.write(content)

