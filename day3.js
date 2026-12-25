
// Day 3: JavaScript Profile Filtering

// 1. Create an array of LinkedIn profiles
const profiles = [
  { name: "Amit", headline: "Software Engineer at Deloitte" },
  { name: "Sara", headline: "Product Designer at Adobe" },
  { name: "Rahul", headline: "Data Analyst at Deloitte" },
  { name: "Priya", headline: "Software Engineer at Google" },
  { name: "Neha", headline: "Business Analyst at TCS" }
];

// 2. Create a reusable filtering function
function filterProfiles(list, keyword) {

  // Store matching profiles here
  const matches = [];

  // Check each profile one by one
  for (const profile of list) {

    // Convert headline and keyword to lowercase
    const headline = profile.headline.toLowerCase();
    const searchKeyword = keyword.toLowerCase();

    // Check whether headline contains the keyword
    if (headline.includes(searchKeyword)) {
      matches.push(profile);
    }
  }

  // Return matching profiles
  return matches;
}

// 3. Test the function
const result1 = filterProfiles(profiles, "Deloitte");
const result2 = filterProfiles(profiles, "software engineer");

// 4. Display results
console.log("Deloitte Profiles:");
console.log(result1);

console.log("Software Engineer Profiles:");
console.log(result2);
