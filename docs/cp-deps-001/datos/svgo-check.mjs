import { createRequire } from 'node:module';
const req = createRequire(process.argv[2] + '/package.json');
const { optimize } = await import(req.resolve('svgo'));
const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><style>.a > rect:first-child, #b[fill="red"] { fill: blue }</style><g class="a"><rect width="5" height="5"/><rect width="2" height="2"/></g><circle id="b" fill="red" r="2"/></svg>';
const out = optimize(svg, { multipass: true, plugins: ['preset-default', 'inlineStyles'] });
console.log(out.data);
