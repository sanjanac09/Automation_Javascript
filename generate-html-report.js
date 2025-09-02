
import reporter from 'multiple-cucumber-html-reporter';


reporter.generate({
  jsonDir: 'reports',            // This folder must contain login-report.json
  reportPath: 'reports/html',    // This is where the HTML report will be saved
  metadata: {
    browser: {
      name: 'chrome',
      version: 'latest'
    },
    device: 'Local machine',
    platform: {
      name: 'ubuntu',
      version: '20.04'
    }
  }
});
