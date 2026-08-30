import { LinkedIn } from "@/components/ui/icons/LinkedIn";
import { Mail } from "@/components/ui/icons/Mail";
import { Spotify } from "@/components/ui/icons/Spotify";

const LINKEDIN_URL = "https://www.linkedin.com/in/aida-stan-2p0";
const EMAIL_URL = "mailto:stan.aida97@gmail.com";
const SPOTIFY_URL = "https://open.spotify.com/user/5va4jrlyr1t4s3qz20ehtmm5z?si=539de74b4b0949b1";

const iconClass = "size-8 text-gray-700";

export function Footer() {
  return (
    <footer className="bg-white py-12">
      <div className="mx-auto w-full max-w-xl px-4 lg:max-w-6xl lg:px-10">
        <div className="flex flex-col items-center gap-6 lg:gap-8">
          <nav
            className="flex items-center gap-10"
            aria-label="Social links">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition-opacity hover:opacity-70">
              <LinkedIn className={iconClass} />
            </a>
            <a
              href={EMAIL_URL}
              aria-label="Email"
              className="transition-opacity hover:opacity-70">
              <Mail className={iconClass} />
            </a>
            <a
              href={SPOTIFY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Spotify playlist"
              className="transition-opacity hover:opacity-70">
              <Spotify className={iconClass} />
            </a>
          </nav>

          <p className="text-center text-base text-gray-400 lg:text-lg">@ 2026 Aida Stan</p>
        </div>
      </div>
    </footer>
  );
}
