import type { JSX } from "react";
import type { JobCardPropsTypes } from "../data/types";
import { getKeyWords } from "../utils/getKeyWords";

const jobsLogos = import.meta.glob<string>("../assets/images/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});

export default function JobCard({
  job,
  filters,
  handleToggleFilter,
}: JobCardPropsTypes): JSX.Element {
  const keyWords: string[] = getKeyWords(job);
  const logoSrc = jobsLogos[job.logo];

  return (
    <article
      className={`flex flex-col sm:flex-row items-start sm:items-center sm:gap-4 md:gap-6 relative pt-8 pb-6 sm:py-8 pl-5 pr-6 sm:pl-8.75 sm:pr-10 border-l-5 ${job.featured ? "border-l-primary" : "border-l-transparent"} bg-white rounded-md shadow-custom`}
    >
      {logoSrc && (
        <img
          src={logoSrc}
          alt={`${job.company} Logo`}
          className="absolute sm:static w-12 sm:w-auto -top-6 sm:top-auto left-5 sm:left-auto"
        />
      )}
      <div className="flex flex-col">
        <h2 className="order-2 text-[15px] sm:text-lg lg:text-[1.375rem] font-bold mt-3 mb-4 sm:mb-2 text-dark leading-[1.2] transition-colors duration-200 hover:text-primary">
          {job.position}
        </h2>
        <div className="flex items-center order-1">
          <h3 className="font-bold text-lg text-primary">{job.company}</h3>
          {job.new && (
            <span className="font-medium uppercase text-sm px-2.25 pt-1.5 pb-0.5 ml-6 sm:ml-4 leading-4 rounded-full bg-primary text-white">
              New!
            </span>
          )}
          {job.featured && (
            <span className="font-medium uppercase text-sm px-2.5 pt-1.5 pb-0.5 ml-2 leading-4 rounded-full bg-dark text-white">
              Featured
            </span>
          )}
        </div>
        <div className="flex items-center lg:text-[1.0625rem] gap-6 lg:gap-9.5 order-3 text-secondary leading-4">
          <p>{job.postedAt}</p>
          <p className="relative [&:before,&:after]:content-[''] [&:before,&:after]:absolute [&:before,&:after]:w-1 [&:before,&:after]:h-1 [&:before,&:after]:rounded-full [&:before,&:after]:bg-secondary/60 [&:before,&:after]:mt-[-1.5px] [&:before,&:after]:top-1/2 [&:before,&:after]:-translate-y-1/2 before:-left-3.5 lg:before:-left-5.25 after:-right-3.5 lg:after:-right-5.25">
            {job.contract}
          </p>
          <p>{job.location}</p>
        </div>
      </div>
      <ul className="flex flex-wrap ml-0 sm:ml-auto w-full sm:w-auto gap-4 pt-4.5 sm:pt-0 border-t border-t-[hsl(180deg_8%_52%/50%)] sm:border-0 mt-4.5 sm:mt-0">
        {keyWords.map(
          (word: string, index: number): JSX.Element => (
            <li key={`${index}-${word}`}>
              <button
                type="button"
                className={`leading-4 px-2.75 pt-2.5 pb-1.5 ${filters.includes(word) ? "bg-primary text-light" : "bg-light text-primary"} font-bold rounded-sm transition-colors duration-200 hover:cursor-pointer hover:bg-primary hover:text-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary focus-visible:bg-primary focus-visible:text-light`}
                onClick={() => handleToggleFilter(word)}
              >
                {word}
              </button>
            </li>
          ),
        )}
      </ul>
    </article>
  );
}
