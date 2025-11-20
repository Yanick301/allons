import eslintConfigNext from "eslint-config-next"

const nextRules = eslintConfigNext.map((config) => {
  if (!config.rules) {
    return config
  }
  return {
    ...config,
    rules: {
      ...config.rules,
      "react-hooks/set-state-in-effect": "off",
    },
  }
})

const config = [
  {
    ignores: [
      "node_modules",
      ".next",
      "dist",
      "build",
      "coverage",
      "**/*.min.js",
      "**/.*",
    ],
  },
  ...nextRules,
]

export default config

