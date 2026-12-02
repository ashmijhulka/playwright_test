//Behavior Driven Development
//It is a testing approach.to acheive this we need a BDD tool or framework.The framework is called cucumber
//components of BDD
//1.Feature file--all the files or steps that we are testing is mentioned in feature file
//gherkin language is used to write the steps in feature file
//steps written using this language is called gherkin syntax
//keywords used in gherkin
//Feature--what type of functionality is described in feature keyword
//Scenario--each scenario represents each test case--eg:feature login functionality--1st scenario--valid login,2nd scenario--invalid username etc
//Given--precondition is mentioned using this keyword
//When--actions are mentioned in this keyword-- eg:type,click etc
//Then--expected resuls are defined in this keyword
//And--multiple steps can be defined in when and then using and keyword
//extension of feature file is always filename.feature
//2.Step definition file
//all the steps mentioned in feature file is written in a test method format inside the step defintion file
//filename.steps.js is the extension
//npx cucumber-js feature/login.feature --import step-definition/login.steps.js--to run steps file
//npm install --save-dev @cucumber/cucumber
//--BDD hooks--
//beforeall--executes ones before all scenarios
//afterall--executes once after all scenarios
//before--executes before each scenario
//after--executes after each scenario
//beforestep--executes before every step
//afterstep--executes after every step
//parametirized bdd
//--bdd tags--
//grouping the scenarios based on the tag name.when we call using the tag name ,the scenarios mentioned under the tag name will be executed 
//@ should be used before the tag name
//--common tagnames--
//1. smoke--critical functionalities are tagged with this
//2.regression--when new features are added or during bug fixes ,this tag is used to verify the already existing functionalities is not broken
//3.sanity--to group the new build and test when there is a bug fix or addition of new feature
//--bdd retry-- npx cucumber-js feature/login.feature --import step-definition/login.steps.js --retry 2
//workers in playwright is mainly used for parallel execution
//git is a version control tool
//github is a online hosting platform
//git is used to track the chnages in code
//github is used for mainly sharing the code in between team
//adv of git --no need of network
//github needs network to work




