import { useEffect } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "./redux/store";

function AppWrapper({ children }: { children: React.ReactNode }) {
  const { theme } = useSelector((state: RootState) => state.theme);

 useEffect(() => {
  const html = document.documentElement;
  const body = document.body;

  if (theme === "dark") {
    html.classList.add("dark");
    body.classList.add("bg-black");
    body.classList.remove("bg-white");
  } else {
    html.classList.remove("dark");
    body.classList.add("bg-white");
    body.classList.remove("bg-black");
  }
}, [theme]);


return (
<div>    {children}
  </div>
);
}

export default AppWrapper;
