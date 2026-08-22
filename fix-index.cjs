const fs = require("fs");
let code = fs.readFileSync("src/routes/index.tsx", "utf8");

// Fix the import of images and featured
code = code.replace(
  'import images from "@/lib/images";',
  'import { images, courses } from "@/lib/site-data";',
);

code = code.replace(
  "const featured = courses.slice(0, 5);",
  "const featured = courses.slice(0, 3);",
);

fs.writeFileSync("src/routes/index.tsx", code);
