import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const scanRoots = ["src", "public"];
const forbidden = [
  /littleo/i,
  /elementor/i,
  /case-addons/i,
  /wp-content/i,
  /contact-form-7/i,
  /font-awesome-pro/i,
  /pxl-/i,
  /woocommerce/i,
];
const allowedBinaryExtensions = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".ico", ".woff", ".woff2", ".ttf", ".eot"]);
const issues = [];
let scanned = 0;

function walk(directory) {
  if (!fs.existsSync(directory)) return;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
      continue;
    }
    const relative = path.relative(root, fullPath).replaceAll(path.sep, "/");
    if (allowedBinaryExtensions.has(path.extname(entry.name).toLowerCase())) continue;
    scanned += 1;
    const fileContent = fs.readFileSync(fullPath, "utf8");
    for (const pattern of forbidden) {
      if (pattern.test(relative) || pattern.test(fileContent)) {
        issues.push(`${relative}: matched ${pattern}`);
      }
    }
  }
}

for (const directory of scanRoots) walk(path.join(root, directory));
for (const oldDirectory of ["public/littleo-css", "public/littleo-js", "public/littleo-vendor"]) {
  if (fs.existsSync(path.join(root, oldDirectory))) issues.push(`Legacy directory remains: ${oldDirectory}`);
}

console.log(`Scanned ${scanned} text/source files.`);
if (issues.length) {
  console.error("Independent-release audit failed:");
  for (const issue of [...new Set(issues)]) console.error(`- ${issue}`);
  process.exitCode = 1;
} else {
  console.log("No known previous-theme, page-builder, WordPress or Pro icon-package references detected in src/ or public/.");
}
