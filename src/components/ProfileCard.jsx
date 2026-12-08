import { formatJoinDate } from "../utils/formatters";
import ProfileStats from "./ProfileStats";
import ProfileLinks from "./ProfileLinks";

export default function ProfileCard({ userData }) {
  if (!userData) return null;

  return (
    <div className="relative bg-[#fefefe] dark:bg-[#1e2a47] rounded-[15px] shadow-custom dark:shadow-none p-6 md:p-10 w-full">
      <div className="flex flex-col gap-6 md:gap-[30px] xl:gap-4 xl:w-[480px] xl:ml-auto">
        {/* Profile Header */}
        <div className="flex gap-5 mb-2.5 md:mb-0">
          <img
            src={userData.avatar_url}
            alt={userData.login}
            className="w-[70px] h-[70px] md:w-[117px] md:h-[117px] rounded-full xl:absolute xl:left-0 xl:ml-10"
          />

          <div className="flex flex-col md:justify-center xl:flex-row xl:justify-between w-full">
            <div className="flex flex-col justify-between xl:gap-0.5">
              <h2 className="text-[16px] md:text-[26px] font-bold text-[#2b3442] dark:text-white">
                {userData.name || userData.login}
              </h2>
              <a
                href={userData.html_url}
                target="_blank"
                rel="noreferrer"
                className="text-[#0079ff] text-[13px] md:text-[16px] hover:underline"
              >
                @{userData.login}
              </a>
            </div>

            <p className="text-[13px] md:text-[15px] xl:pt-2.5 text-[#4b6a9b] dark:text-white">
              {formatJoinDate(userData.created_at)}
            </p>
          </div>
        </div>

        {/* Bio */}
        <p
          className={`leading-[25px] text-[13px] md:text-[15px] ${
            userData.bio ? "opacity-100" : "opacity-75"
          }`}
        >
          {userData.bio || "This profile has no bio"}
        </p>

        {/* Stats */}
        <ProfileStats
          repos={userData.public_repos}
          followers={userData.followers}
          following={userData.following}
        />

        {/* Bottom Info Links */}
        <ProfileLinks
          location={userData.location}
          blog={userData.blog}
          twitter={userData.twitter_username}
          company={userData.company}
        />
      </div>
    </div>
  );
}