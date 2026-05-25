---
name: weather-builder
description: A specialized skill for scaffolding a Node.js weather tracking CLI application using best practices and standard schemas.
---

# Weather Builder Skill Instructions

When the user activates this skill, execute the following multi-step workflow to build the application:

1. **Scaffold Environment**: Initialize a standard Node.js project. Install `axios` for API fetching and `dotenv` for environment variable safety.
2. **Apply Data Schema**: Read the local file `schema-template.json` relative to this skill directory to structure the weather objects.
3. **Write the Engine**: Create a `weather.js` file that queries a free public weather API (like wttr.in or OpenWeatherMap).
4. **Implement CLI Interface**: Create an `index.js` file that accepts a city argument via the terminal (e.g., `node index.js Orlando`).
5. **Validation**: Test the output to ensure the console prints a formatted string containing the temperature and weather conditions.