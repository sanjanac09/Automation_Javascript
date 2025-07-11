export default {
  default: {
    require: ['features/step-definitions/*.js'],   // for step definitions
    import: ['features/support/hooks.js'],         // for Before/After hooks
    format: ['progress'],
    timeout: 60000
  }
};
