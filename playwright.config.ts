import { defineConfig, devices } from '@playwright/test';
import type { TestOptions } from './test-options';

  require ('dotenv').config();

export default defineConfig<TestOptions>({
  timeout: 40000,
  globalTimeout:60000,

  retries: 1,
  reporter: [
    ['json', {outputFile: 'test-results/jasonReport.json'}],
    ['junit', {outputFile: 'test-results/junitReport.xml'}],
    ['html']
  ]
  ,



  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
     baseURL: 'http://localhost:4200',
     globalsQaURL: 'https://www.globalsqa.com/demo-site/draganddrop/',
    //  baseURL: process.env.DEV === '1' ? 'http://localhost:4201/'
    //         : process.env.STAGING === '1' ? 'http://localhost"4202/'
    //         : 'http://localhost:4200/',



    trace: 'on-first-retry',
    actionTimeout:5000,
    navigationTimeout: 5000,
    video: {
      mode: 'off',
      size: {width: 1920, height: 1080}
    }    
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    {
      name: 'mobile',
      testMatch: 'testMobile.spec.ts',
      use : {
        ... devices ['iPhone 13 Pro Max'],
       // viewport: {width: 414, height: 800}
      }
      
    }
  
  
  
  ]
    
   
});
