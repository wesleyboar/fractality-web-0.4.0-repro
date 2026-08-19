'use strict';

const mandelbrotPackage = require('@fractality/mandelbrot');
const fractal = require('@fractality/fractality').create();
const mandelbrot = mandelbrotPackage.default || mandelbrotPackage;

const themeConfig = require('./fractality.theme.js');
const theme = mandelbrot(themeConfig);

fractal.set('project.title', 'fractality-web@0.4.0 repro');

fractal.components.set('path', __dirname + '/src/components');
fractal.docs.set('path', __dirname + '/docs');

fractal.web.set('builder.dest', __dirname + '/demo');
fractal.web.theme(theme);

module.exports = fractal;
