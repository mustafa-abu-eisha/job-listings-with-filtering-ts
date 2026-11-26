import { useMemo, useState, type JSX } from "react";
import JobCard from "./components/JobCard";
import type { JobTypes } from "./data/types";

import jobs from "./data/data.json";
import { getKeyWords } from "./utils/getKeyWords";

import removeIcon from "./assets/images/icon-remove.svg";

function App(): JSX.Element {
  const [filters, setFilters] = useState<string[]>([]);

  const filteredJobs = useMemo((): JobTypes[] => {
    if (filters.length === 0) return jobs;
    return jobs.filter((job: JobTypes): boolean => {
      const keyWords: string[] = getKeyWords(job);

      return filters.every((filter: string) => keyWords.includes(filter));
    });
  }, [filters]);

  const isFilterFound = filters.length > 0;

  const handleToggleFilter = (filterName: string): void => {
    setFilters((prev: string[]): string[] =>
      prev.includes(filterName)
        ? prev.filter((item) => item !== filterName)
        : [...prev, filterName],
    );
  };

  return (
    <>
      <header className="h-39 w-full flex items-end bg-primary bg-(image:--bg-header-mobile) md:bg-(image:--bg-header-desktop) bg-cover bg-center bg-no-repeat"></header>
      <main>
        <h1 className="sr-only">Job Listings With Filtering</h1>
        <div className="container">
          {isFilterFound && (
            <div className="flex justify-between items-center gap-4 py-5 pl-5 pr-6 sm:px-10 rounded-md relative -top-9 bg-white shadow-custom">
              <ul className="flex gap-4 flex-wrap">
                {filters.map(
                  (filter: string): JSX.Element => (
                    <li
                      key={filter}
                      className="flex rounded-sm overflow-hidden"
                    >
                      <p className="leading-4 py-2 pl-2.5 pr-3 bg-light text-primary font-bold text-[0.9375rem]">
                        {filter}
                      </p>
                      <button
                        type="button"
                        className="py-2 px-2.25 bg-primary transition-colors duration-200 hover:cursor-pointer hover:bg-dark focus-visible:outline-0 focus-visible:bg-dark"
                        aria-label={`Remove ${filter} Filter`}
                        onClick={() => handleToggleFilter(filter)}
                      >
                        <img src={removeIcon} alt="" />
                      </button>
                    </li>
                  ),
                )}
              </ul>
              <button
                type="button"
                className="text-secondary font-bold leading-4 rounded-xs transition-colors duration-200 hover:cursor-pointer hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary focus-visible:text-primary focus-visible:underline"
                onClick={() => setFilters([])}
              >
                Clear
              </button>
            </div>
          )}
          <section
            className={`${isFilterFound ? "pt-5 sm:pt-1" : "pt-14 sm:pt-19"} pb-8.5 sm:pb-30 flex gap-10 sm:gap-6 flex-col`}
          >
            {filteredJobs.map(
              (job: JobTypes): JSX.Element => (
                <JobCard
                  key={job.id}
                  job={job}
                  filters={filters}
                  handleToggleFilter={handleToggleFilter}
                />
              ),
            )}
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
