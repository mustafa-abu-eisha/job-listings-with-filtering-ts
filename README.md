# Frontend Mentor - Job listings with filtering solution

This is a solution to the [Job listings with filtering challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/job-listings-with-filtering-ivstIPCt).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Filter job listings based on the categories

### Screenshot

|                                          The Design Without Filter                                          |                                          The Design With Filter                                          |
| :---------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------: |
| <img src="./src/assets/images/design-screenshot.png" width="100%" alt="Design Without Filter Screenshot" /> | <img src="./src/assets/images/filter-screenshot.png" width="100%" alt="Design With Filter Screenshot" /> |

### Links

- [Solution URL Here](https://github.com/mustafa-abu-eisha/job-listings-with-filtering-ts)
- [Live Site URL Here](https://job-listings-with-filtering-ts-live.pages.dev/)

## My process

### Built with

- Semantic HTML5 markup
- Mobile-first workflow
- [React](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Vite](https://vite.dev/) - Build tool and dev server

### What I learned

Building this project with TypeScript and Tailwind CSS helped reinforce strongly typed state modeling for dynamic filtering and clean component composition:

- **Typed filter criteria and job data:** Defining explicit interfaces and union types for job listings and active filter tags (`role`, `level`, `languages`, and `tools`) prevented mismatched property names and caught edge cases during compile time.
- **Multi-tag filter matching:** Filtering listings so every active tag must be present in a job's combined categories kept the filter bar synchronized with the displayed cards and allowed single-tag removal or clearing all filters cleanly.
- **Responsive layout with Tailwind CSS:** Structuring card metadata, badges, and the floating filter bar across mobile and desktop breakpoints using utility classes kept styling consistent and maintainable.

```tsx
export interface JobTypes {
  id: number;
  company: string;
  logo: string;
  new: boolean;
  featured: boolean;
  position: string;
  role: string;
  level: string;
  postedAt: string;
  contract: string;
  location: string;
  languages: string[];
  tools: string[];
}

import { getKeyWords } from "./utils/getKeyWords";

const filteredJobs = useMemo((): JobTypes[] => {
  if (filters.length === 0) return jobs;
  return jobs.filter((job: JobTypes): boolean => {
    const keyWords: string[] = getKeyWords(job);

    return filters.every((filter: string) => keyWords.includes(filter));
  });
}, [filters]);
```

### Continued development

In future iterations and similar projects, I plan to focus on:

- Syncing active filter tags with URL query parameters so filtered views can be bookmarked or shared directly.

- Adding keyboard navigation and clear ARIA labels for interactive filter chips and clear/remove buttons.

- Expanding unit and integration tests for filter state transitions and edge cases (such as empty filter states).

### Useful resources

- [React Documentation](https://react.dev/) - Helpful reference for component state, derived filtered lists, and clean UI patterns.
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - Useful for modeling data structures, union types, and array predicates safely.
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Great reference for responsive breakpoints, spacing utilities, and hover states.

## Author

- [Frontend Mentor Profile](https://www.frontendmentor.io/profile/mustafa-abu-eisha)
- [GitHub Profile](https://github.com/mustafa-abu-eisha)
- [LinkedIn Profile](https://www.linkedin.com/in/mustafaabueisha)

## Acknowledgments

Thanks to Frontend Mentor for providing realistic design challenges that help improve frontend development skills through hands-on practice.
