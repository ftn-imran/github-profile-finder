import { formatWebsiteUrl } from "../utils/formatters";

export default function ProfileLinks({ location, blog, twitter, company }) {
  const items = [
    {
      id: "location",
      value: location,
      isLink: false,
      icon: (
        /* Clean Location Pin Icon */
        <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
          />
        </svg>
      ),
    },
    {
      id: "website",
      value: blog,
      isLink: true,
      href: formatWebsiteUrl(blog),
      icon: (
        /* Clean Website Chain Link Icon */
        <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z"
          />
        </svg>
      ),
    },
    {
      id: "twitter",
      value: twitter,
      isLink: true,
      href: twitter ? `https://twitter.com/${twitter}` : "#",
      icon: (
        /* Clean Twitter Bird Icon */
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
        </svg>
      ),
    },
    {
      id: "company",
      value: company,
      isLink: false,
      icon: (
        /* Clean Office Building Icon */
        <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-col md:flex-row md:flex-wrap justify-between gap-y-4">
      {items.map((item) => {
        const isAvailable = Boolean(item.value && item.value.trim() !== "");

        return (
          <div
            key={item.id}
            className={`w-full md:w-[47.5%] flex items-center gap-3.5 text-[13px] md:text-[15px] ${
              !isAvailable ? "opacity-50" : "opacity-100"
            }`}
          >
            <div className="w-5 shrink-0 flex items-center justify-center text-[#4b6a9b] dark:text-white">
              {item.icon}
            </div>

            {item.isLink && isAvailable ? (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="hover:underline break-all text-[#4b6a9b] dark:text-white"
              >
                {item.value}
              </a>
            ) : (
              <p className="break-words text-[#4b6a9b] dark:text-white">
                {isAvailable ? item.value : "Not Available"}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}