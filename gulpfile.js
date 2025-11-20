const gulp = require("gulp");
const nunjucksRender = require("gulp-nunjucks-render");
const htmlmin = require("gulp-htmlmin");
const browserSync = require("browser-sync").create();
const cleanCSS = require("gulp-clean-css");
const uglify = require("gulp-uglify");
const sass = require("gulp-sass")(require("sass"));

// Compile templates
function templates() {
  return gulp
    .src("src/templates/*.njk")
    .pipe(
      nunjucksRender({
        path: ["src/templates/"]
      })
    )
    .pipe(htmlmin({ collapseWhitespace: true }))
    .pipe(gulp.dest("dist"))
    .pipe(browserSync.stream());
}

// CSS
function styles() {
  return gulp
    .src("src/assets/css/*.css")
    .pipe(cleanCSS())
    .pipe(gulp.dest("dist/assets/css"))
    .pipe(browserSync.stream());
}

// JS
function scripts() {
  return gulp
    .src("src/assets/js/*.js")
    .pipe(uglify())
    .pipe(gulp.dest("dist/assets/js"))
    .pipe(browserSync.stream());
}

// Live server
function serve() {
  browserSync.init({ server: "dist" });

  gulp.watch("src/templates/**/*.njk", templates);
  gulp.watch("src/assets/css/*.css", styles);
  gulp.watch("src/assets/js/*.js", scripts);
}

exports.default = gulp.series(
  gulp.parallel(templates, styles, scripts),
  serve
);
