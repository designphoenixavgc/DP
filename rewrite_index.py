import re

with open('src/routes/index.tsx', 'r') as f:
    content = f.read()

# Replace hero tagline
content = re.sub(
    r'<span className="text-bone/60">a creative arts academy</span>',
    '<span className="text-bone/60">Leading Creative Education Institute</span>',
    content
)

# Replace hero main text
content = re.sub(
    r'Frame \\& <br /> Forge <Accent>Studio</Accent>',
    'Master Creative<br />Skills That <Accent>Matter</Accent>',
    content
)

# Replace CTA heading
content = re.sub(
    r'Come sit in on a <Accent>critique\.</Accent>',
    'Ready to start your <Accent>creative journey?</Accent>',
    content
)

# Replace CTA sub-heading
content = re.sub(
    r'Visit the floor before you commit to anything\. No pitch, no pressure\.',
    'Join 5000+ students who transformed their careers with our industry-aligned programs.',
    content
)

# Replace "Book a studio visit"
content = re.sub(
    r'Book a studio visit',
    'Get Started Today',
    content
)

# Replace "Focus your <Accent>craft</Accent>"
content = re.sub(
    r'Focus your <Accent>craft</Accent>',
    'Industry-Ready <Accent>Programs</Accent>',
    content
)

# Replace "Studio rules,<br />\s*<Accent>not school rules\.</Accent>"
content = re.sub(
    r'Studio rules,\s*<br />\s*<Accent>not school rules\.</Accent>',
    'Building Creative<br />Careers <Accent>Since 2020.</Accent>',
    content
)

# Replace "How we teach"
content = re.sub(
    r'How we teach',
    'About DesignPhoenix',
    content
)

with open('src/routes/index.tsx', 'w') as f:
    f.write(content)

