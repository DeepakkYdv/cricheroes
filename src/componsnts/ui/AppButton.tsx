import Image from "next/image";
import React from "react";

const AppButtons = () => {
  return (
    <div className="flex items-center space-x-2">
      <a href="https://cricheroes.page.link/TwRw" target="_blank" rel="noopener noreferrer">
        <Image
        height={25}
        width={25}
          src="https://media.cricheroes.in/cricheroes_website_new/images/logos/play_store.png"
          alt="Play Store"
        />
      </a>
      <a
        href="https://apps.apple.com/us/app/cricheroes-cricket-scoring-app/id1222844050?ls=1"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Image
        height={25}
        width={25}
          src="https://media.cricheroes.in/cricheroes_website_new/images/logos/app_store.png"
          alt="App Store"
        />
      </a>
    </div>
  );
};

export default AppButtons;
