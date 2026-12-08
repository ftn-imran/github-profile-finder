export default function ProfileStats({ repos, followers, following }) {
  const stats = [
    { label: "Repos", value: repos },
    { label: "Followers", value: followers },
    { label: "Following", value: following },
  ];

  return (
    <div className="flex justify-between bg-[#f6f8ff] dark:bg-[#141d2f] rounded-[10px] p-[18px] md:py-[18px] md:px-8 xl:my-5 text-center md:text-left">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col w-full gap-2">
          <p className="text-[11px] md:text-[13px] text-[#4b6a9b] dark:text-white">
            {stat.label}
          </p>
          <p className="text-[16px] md:text-[22px] font-bold text-[#2b3442] dark:text-white">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}