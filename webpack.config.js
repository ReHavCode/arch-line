

// * Webpack config
const path = require('path');

module.exports = {
  mode: 'development',

  entry: {
    main: path.resolve(__dirname, 'src/frontend/js/main.js'),
  },

  output: {
    path: path.resolve(__dirname, 'public/dist'),
    filename: 'js/[name].bundle.js',
    clean: true,
  },

  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: 'babel-loader',
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },

  devtool: 'source-map',
};


// // * Webpack config
// const path = require('path');

// module.exports = {
//   mode: 'development',

//   entry: {
//     main: path.resolve(__dirname, 'src/frontend/js/main.js'),
//   },

//   output: {
//     path: path.resolve(__dirname, 'public/dist'),
//     filename: 'js/[name].bundle.js',
//     clean: true,
//   },

//   module: {
//     rules: [
//       {
//         test: /\.js$/,
//         exclude: /node_modules/,
//         use: 'babel-loader',
//       },
//       {
//         test: /\.css$/i,
//         use: [
//           'style-loader',
//           'css-loader',
//           {
//             loader: 'postcss-loader',
//             options: {
//               postcssOptions: {
//                 plugins: [
//                   require('tailwindcss'),
//                   require('autoprefixer'),
//                 ],
//               },
//             },
//           },
//         ],
//       },
//     ],
//   },

//   devtool: 'source-map',
// };

