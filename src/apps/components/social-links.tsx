type socialLinksTypes = {
  SocialData: {
    icon: React.ReactNode;
    url: string;
  }[];
  className?: string;
};
export const SocialLink = ({ SocialData, className = "" }: socialLinksTypes) => {
  return (
    <div className={`flex justify-center items-center flex-wrap gap-5 ${className}`}>
      {SocialData.map((soc, index) => (
        <a
          key={index}
          href={soc.url}
          target={soc.url.includes("mailto") ? "_self" : "_blank"}
          rel="noopener noreferrer"
          className="cursor-pointer text-spidey-cream transform transition-transform duration-300 hover:scale-125 hover:text-spidey-red [&>svg]:text-current"
        >
          {soc.icon}
        </a>
      ))}
    </div>
  );
};
