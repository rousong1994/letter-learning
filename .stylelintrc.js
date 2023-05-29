module.exports = {
  extends: ['stylelint-config-recess-order', 'stylelint-config-standard', 'stylelint-config-standard-scss'],
  overrides: [
    {
      files: ['.js', '.jsx', '.ts'].flatMap((ext) => [`*${ext}`, `**/*${ext}`]),
      customSyntax: '@stylelint/postcss-css-in-js',
    },
    {
      files: ['.vue', '.htm', '.html'].flatMap((ext) => [
        `*${ext}`,
        `**/*${ext}`,
      ]),
      customSyntax: 'postcss-html',
    },
    {
      files: ['.md', '.markdown'].flatMap((ext) => [`*${ext}`, `**/*${ext}`]),
      customSyntax: 'postcss-markdown',
    },
    {
      files: ['**/*.scss'],
      customSyntax: 'postcss-scss',
    },
  ],
  "rules": {
    "no-empty-source": null,
    "selector-class-pattern": null,
    "no-descending-specificity": null,
    "selector-pseudo-class-no-unknown": null
  }
}
