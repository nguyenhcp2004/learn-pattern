import { HomePresenter, type HomePresenterProps } from "./HomePresenter";

const homeContent: HomePresenterProps = {
  title: "To get started, edit the page.tsx file.",
  description: "Looking for a starting point or more instructions? Head over to",
  links: {
    templates: {
      label: "Templates",
      href: "https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app",
    },
    learning: {
      label: "Learning",
      href: "https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app",
    },
    deploy: {
      label: "Deploy Now",
      href: "https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app",
    },
    docs: {
      label: "Documentation",
      href: "https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app",
    },
  },
};

export function HomeContainer() {
  return <HomePresenter {...homeContent} />;
}
