import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import { useTheme } from "./hooks/useTheme";
import { fetchGithubUser } from "./services/githubApi";

export default function App() {
  const { darkMode, toggleTheme } = useTheme();
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (username) => {
    setIsLoading(true);
    setError(false);
    try {
      const data = await fetchGithubUser(username);
      setUserData(data);
    } catch (err) {
      setError(true);
    } finally {
      setIsLoading(false);
    }
  };

  // Default user load ("ftn-imran") jaise aapke original script.js me tha
  useEffect(() => {
    handleSearch("ftn-imran");
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center justify-center py-8 px-6">
      <div className="w-[327px] md:w-[573px] xl:w-[730px] flex flex-col gap-9">
        <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />

        <main className="w-full flex flex-col gap-4 md:gap-6">
          <SearchBar
            onSearch={handleSearch}
            error={error}
            clearError={() => setError(false)}
            isLoading={isLoading}
          />
          <ProfileCard userData={userData} />
        </main>
      </div>
    </div>
  );
}