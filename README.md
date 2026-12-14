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
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Filter job listings based on the categories

### Screenshot

|                                         The Design Without Filter                                          |                                         The Design With Filter                                          |
| :--------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------: |
| <img src="./docs/screenshots/design-screenshot.png" width="100%" alt="Design Without Filter Screenshot" /> | <img src="./docs/screenshots/filter-screenshot.png" width="100%" alt="Design With Filter Screenshot" /> |

### Links

- [GitHub Repository](https://github.com/mustafa-abu-eisha/job-listings-with-filtering-ts)
- [Live Demo](https://job-listings-with-filtering-ts-live.pages.dev/)

## My process

### Built with

- Semantic HTML5 markup
- Mobile-first workflow
- [React](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Vite](https://vite.dev/) - Build tool and dev server
- [Cloudflare Pages](https://pages.cloudflare.com/) - Deployment and hosting

### What I learned

Building this project with React, TypeScript, and Tailwind CSS reinforced typed state modeling, memoized filtering logic, and responsive UI layout:

- **Strongly typed filter and job models:** Defining explicit TypeScript interfaces and types for job listings and active filter criteria helped catch mismatches early and keep state updates predictable.
- **Multi-tag filtering and memoization:** Combining job attributes into searchable keywords and matching every active filter tag with `every` inside `useMemo` keeps filtering accurate and avoids unnecessary recalculations when unrelated renders occur.
- **Responsive layout with Tailwind CSS:** Structuring job cards, category tags, and the active filter bar across mobile and desktop screens using utility classes kept styling consistent across viewports.

```tsx
const filteredJobs = useMemo((): JobTypes[] => {
  if (filters.length === 0) return jobs;

  return jobs.filter((job: JobTypes): boolean => {
    const keyWords: string[] = getKeyWords(job);
    return filters.every((filter: string) => keyWords.includes(filter));
  });
}, [filters]);
```

### Continued development

In future iterations, I plan to focus on:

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
