const fs = require('fs');

let code = fs.readFileSync('src/routes/index.tsx', 'utf8');

// Parallax for the main hero image
code = code.replace(
  '<img\n                src={images.studioCritique}\n                alt="Students in a critique session"\n                className="size-full object-cover scale-105"\n              />',
  '<motion.img\n                src={images.studioCritique}\n                alt="Students in a critique session"\n                className="size-full object-cover"\n                initial={{ scale: 1.1 }}\n                animate={{ scale: 1.05 }}\n                transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}\n              />'
);

fs.writeFileSync('src/routes/index.tsx', code);
