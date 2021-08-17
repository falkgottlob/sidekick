module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true
  },
  extends: [
    "plugin:react/recommended",
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:@typescript-eslint/recommended-requiring-type-checking",
    "plugin:jest/recommended",
    "prettier"
  ],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaFeatures: {
      jsx: true
    },
    ecmaVersion: 12,
    sourceType: "module",
    project: "./tsconfig.json"
  },
  plugins: ["react", "@typescript-eslint", "jest", "import"],
  rules: {
    "no-unused-vars": "off",
    "@typescript-eslint/no-unused-vars": ["error"],
    // /*
    //  * TypeScript
    //  */

    // Let us explicitly override using `@ts-ignore` when we need to
    "@typescript-eslint/ban-ts-comment": "off",

    // TS already requires us to type functions
    "react/prop-types": "off",

    // Don't require explicit return types
    "@typescript-eslint/explicit-module-boundary-types": "off",

    // Allow us to explicitly assert things as true
    "@typescript-eslint/no-non-null-assertion": "off",

    // Require us to explicitly override this rule in order to use `any`
    "@typescript-eslint/no-explicit-any": "error",

    // If we've explicitly set something as any, let us use it however we want
    "@typescript-eslint/no-unsafe-member-access": "off",
    "@typescript-eslint/no-unsafe-assignment": "off",
    "@typescript-eslint/no-unsafe-call": "off",

    // On by default, but allows allows functions to return promises where void return is expected
    "@typescript-eslint/no-misused-promises": [
      "error",
      {
        checksVoidReturn: false
      }
    ],

    // On by default, but allow empty constructors as to not conflict with no-useless-constructor role
    "@typescript-eslint/no-empty-function": [
      "error",
      { allow: ["constructors"] }
    ],

    /*
     * Functional
     */

    // `===` instead of `==`
    eqeqeq: "error",

    // Require const instead of let
    "prefer-const": "error",

    // Require named exports instead of default exports
    "import/no-default-export": "error",

    // Require import syntax instead of require function
    "import/no-amd": "error",

    /*
     * Stylistic
     */

    // `// hello` instead of `//hello`
    "spaced-comment": "error",

    // `import { sameName }` instead of `import { sameName as sameName }`
    "no-useless-rename": "error",

    // `{ property }` instead of `{ property: property }`
    "object-shorthand": "error",

    // Require only one import statement for a module in a file
    "no-duplicate-imports": "error",

    // No empty constructors, or ones only containing super
    "no-useless-constructor": "error",

    // `obj.test` instead of `obj["test"]`
    "dot-notation": "error",

    // Require import statements to be at the beginning of the file
    "import/first": "error",

    // Require a newline after imports
    "import/newline-after-import": "error"
  },
  overrides: [
    {
      files: ["*.test.ts*"],
      plugins: ["jest"],
      rules: {
        // you should turn the original rule off *only* for test files
        "@typescript-eslint/unbound-method": "off",
        "jest/unbound-method": "error"
      }
    }
  ],
  settings: {
    react: {
      version: "detect"
    }
  }
};
