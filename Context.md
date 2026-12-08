**MainContextFile**
1. Create test cases, pom clases, Assertion based on the prompts provided separately
2. Do not halluciate or assume anything.
3. Create test cases using playwright with typescript framework and update the existing folder/files only if required
4. Do not overwrite any folder or files unless it is absolute needed, in this case, raise a flag when overwrite is performed
5. Segregate the test cases for assertions/validation as classes based on type of testing ex: UI, API or dB testin
6. Store confidential information in .env file
7. Save the reports under reports/ folder for each run, attached screenshot, videos on failure, save this as reports/Nameoffunctionaligy_daterun_xx, where xx is two digit number starting 01.
8. Create a Allure-report and place it under custom-report
9. Create Jenkins file to create a pipeline from github repo and jenkins server
10. create test-data needed for multiple actions as follows in prompts and save it under test-data folder by given functionality name.
11. Create any specific helper calsses needed for test driven or any other purpose in utils folder like random data generator, data reader, dbConnect or anything else
12. Feel free to modify config.ts file but comment it as like // updated by shahzad M
13. feel free to download needed dependency
14. add the tags such as @regression, @smoke, @e2e, @ui,@db,@api as appropriate and update teh same in package.json under script similar to this https://github.com/shahzade99/Playwright-eCommerce-Jenkins-Docker-API-Web-dB/blob/master/package.json 
15. Copy the context from .env to .env-example file and remove teh confidential id and password once the test has been run, passed and no further debugging is needed. 
16. Navige to the application step by step during test case creation to record locators and to handlie any pop ups or alerts
17. Run the test cases and resolve any issues, errors until it is fixed 
18. follow specific test case process if


    18a: test case requests are for UI
    - Create POM classes for each pages under pages/NameOfThePage.ts file
    - Create respective test cases under tests/web/NameOfTheFunctionality.spec.ts
    - Create fixture for all the POM classes in fixture/PageFixture.ts file in such a way we create custom test exported from base, new testPage and retrun expect. follow this process https://github.com/shahzade99/OpenCartPlaywright-DemoBlazeWeb/blob/master/fixtures/pageFixtures.ts
    - Leverage the fixture created above to invoke any method of specific classes
    - For writing test cases, use playwrite inbuilt locators rather than css or Xpath unless absolutely needed.



    18b: test case request are for API
    - create routes for all the methods/endpoints in the api/endpoints/Routes.ts file
    - create schema for each category and save it under api/schemas/nameOfSchemas.ts file
    - Segregate the routes based on categories like Login, products, carts, payments, checkout etc
    - If multiple login needed then leverage storage state methodology to bypass everytime login to the application
    - save the test cases under tests/api/testName.spec.ts
    - Leverage helper class to write any helper function in utils folder for any data driven test
    

    18c: test case request are for dB
    - create test cases under test/db/NameOfTests.spec.ts file
    - leverage utilty folder for any connection related function creation
    - leverage all ready created test cases for complete e2e test validation, for example if login functionality is already existing under web then use the same for database end to end validation such as UI login cration, Admin login validation and dB login data integrity for the same user
    



**4. Banking Application UI Tests**
1. See UI_Test.md file under prompts folder

**5. Banking Application API Tests**
1. See API_Test.md file under prompts folder

**6. Banking Application dB Tests**
1. See DB_Test.md file under prompts folder