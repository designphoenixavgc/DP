import re

with open('src/lib/site-data.ts', 'r') as f:
    content = f.read()

# Change slug "animation" name to "3D Animation & VFX Pro"
content = re.sub(
    r'slug: "animation",\n    name: "Animation",',
    'slug: "animation",\n    name: "3D Animation & VFX Pro",',
    content
)

# Change slug "vfx" name to "VFX Compositing Masterclass"
content = re.sub(
    r'slug: "vfx",\n    name: "VFX",',
    'slug: "vfx",\n    name: "VFX Compositing Masterclass",',
    content
)

# Change slug "ui-ux" name to "UI/UX Design Professional"
content = re.sub(
    r'slug: "ui-ux",\n    name: "UI/UX Design",',
    'slug: "ui-ux",\n    name: "UI/UX Design Professional",',
    content
)

# Change slug "jewellery-cad" name to "Game Development Masterclass"
content = re.sub(
    r'slug: "jewellery-cad",\n    name: "Jewellery CAD",',
    'slug: "game-dev",\n    name: "Game Development Masterclass",',
    content
)

# Change slug "motion-graphics" name to "Motion Graphics Online"
content = re.sub(
    r'slug: "motion-graphics",\n    name: "Motion Graphics",',
    'slug: "motion-graphics",\n    name: "Motion Graphics Online",',
    content
)

# Change slug "graphic-design" name to "Digital Comics & Illustration"
content = re.sub(
    r'slug: "graphic-design",\n    name: "Graphic Design",',
    'slug: "graphic-design",\n    name: "Digital Comics & Illustration",',
    content
)

with open('src/lib/site-data.ts', 'w') as f:
    f.write(content)

