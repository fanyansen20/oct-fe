import { useSelector } from "react-redux";
import "./layout.style.css";
import { authRoleSelector } from "pages/login/login.slice";

export default function Content({
  children,
}: {
  children: React.ReactElement;
}): React.ReactElement {
  const userRole = useSelector(authRoleSelector)
  return (
    <div
      className={`content-container gap-5 ${userRole === 'assessor' ? 'w-full' :'w-[calc(100svw-76px)]'} sm:w-[calc(100svw)]`}
    >
      {children}
    </div>
  );
}
