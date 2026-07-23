# Web Development Project 7 - *Berry Besties Farm*

Submitted by: **Zainab Ahmed**

This web app: **Berry Besties Farm is a React web app where users can create and manage a team of adorable farm animals. Users can choose each Bestie’s name, animal type, farm job, and favorite berry, then view the full crew in the Berry Barn. The app uses Supabase to support full CRUD functionality, including creating, viewing, editing, and deleting Besties, along with unique detail pages for every character. 🍓🐰**

Time spent: **10+** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **The web app contains a page that features a create form to add a new crewmate**
  - Users can name the crewmate
  - Users can set the crewmate’s attributes by clicking on one of several values
- [x] **The web app includes a summary page of all the user’s added crewmates**
  - The Berry Barn Crew page displays all the Besties the user has created
  - The page is sorted by creation date, with the newest Besties appearing first
- [x] **A previously created crewmate can be updated from the list of crewmates in the summary page**
  - Each crewmate has an edit button that will take users to an update form for the relevant crewmate
  - Users can see the current attributes of their crewmate on the update form
  - After editing a crewmate's attributes, the changes are saved to Supabase and reflected throughout the app
- [x] **A previously created crewmate can be deleted from the crewmate list**
  - The detail and edit pages include a button that allows users to delete that crewmate
  - After deleting a crewmate, the crewmate should no longer be visible in the summary page
- [x] **Each crewmate has a direct, unique URL link to an info page about them**
  - Clicking on a crewmate in the summary page navigates to a detail page for that crewmate
  - The detail page contains extra information about the crewmate, including its join date and a short character story
  - Users can navigate to the edit form from the detail page

The following **optional** features are implemented:

- [ ] A crewmate can be given a category upon creation which restricts their attribute value options
  - e.g., a Dungeons and Dragons class or a development team role (project manager, product owner, etc.)
  - User can choose a `category` option to describe their crewmate before any attributes are specified
  - Based on the category value, users are allowed to access only a subset of the possible attributes
- [ ] A section of the summary page, displays summary statistics about a user’s crew on their crew page
  - e.g., the percent of members with a certain attribute 
- [ ] The summary page displays a custom “success” metric about a user’s crew which changes the look of the crewmate list
  - e.g., a pirate crew’s predicted success at commandeering a new galley


The following **additional** features are implemented:

- [x] A custom farm-themed landing page and responsive interface
- [x] Visual animal selection cards with selected states
- [x] Form validation and disabled submit buttons until all required fields are completed
- [x] Loading and not-found states for Bestie detail and edit pages
- [x] Confirmation prompts before deleting a Bestie
- [x] Supabase persistence for creating, reading, updating, and deleting Besties
- [x] Responsive Bestie cards and detail layouts for desktop and mobile screens

## Built With

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [Supabase](https://supabase.com/)
- CSS


## Video Walkthrough

<img src='./berry-farm-walkthrough.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

<!-- Replace the placeholder URL above with the URL for your walkthrough GIF. -->
GIF created with [Kap](https://getkap.co/)

## Lessons Learned

This project helped me learn how to connect a React application to Supabase and use asynchronous database operations to create, retrieve, update, and delete data. I also practiced managing form data and selected options with React state, loading existing records into an edit form, and using effects to fetch data when a page loads.

One challenge was keeping the app's routes and component state organized as more pages were added. React Router made it possible to give every Bestie a unique detail and edit URL, while `useNavigate` allowed the app to redirect users after successful actions. I also learned how important loading, validation, error, empty, and confirmation states are for making a database-backed app clear and reliable.

Another challenge was building a responsive visual design around large character images. I used CSS Grid, Flexbox, media queries, reusable button styles, and responsive image sizing to keep the create form, Berry Barn, and Bestie detail pages usable across different screen sizes.

## Image Credits

- Home screen farm background: [Pinterest source](https://www.pinterest.com/pin/851672979578231607/)
- Animal character images: [Pinterest source](https://www.pinterest.com/pin/914862420709177/)

These images are credited to the sources where they were found. All rights remain with their respective creators and copyright holders.


## License

    Copyright 2026 Zainab Ahmed

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
