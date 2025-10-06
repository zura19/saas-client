import { Link, NavLink } from "react-router-dom";
import Wrapper from "./Wrapper";
import useUser from "@/hooks/useUser";
import UserDropDown from "./UserDropDown";
import CreatePostDialog from "./CreatePostDialog";

export default function Navbar() {
  const { user } = useUser();

  const defaultNavLinkClassName = "hover:text-primary transition-all";
  const activeClassName = "font-bold text-primary transition-all duration-500";

  return (
    <nav className="py-6 border-b bg-[radial-gradient(ellipse_at_bottom,rgb(251,44,54,0.2),transparent_100%)] ">
      <Wrapper className="flex items-center justify-between  ">
        <Link to="/" className="font-bold text-2xl  ">
          Sass
        </Link>

        <ul className="flex gap-4 items-center">
          <NavLink
            to="/"
            className={({ isActive }) =>
              (isActive ? activeClassName : "") +
              " hidden sm:block " +
              defaultNavLinkClassName
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/pricing"
            className={({ isActive }) =>
              (isActive ? activeClassName : "") +
              " hidden sm:block " +
              defaultNavLinkClassName
            }
          >
            Pricing
          </NavLink>
          <NavLink
            to="/posts"
            className={({ isActive }) =>
              (isActive ? activeClassName : "") + "  " + defaultNavLinkClassName
            }
          >
            Posts
          </NavLink>
          {!user && (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                (isActive ? activeClassName : "") +
                " " +
                defaultNavLinkClassName
              }
            >
              Log in
            </NavLink>
          )}

          {user && (
            <>
              <CreatePostDialog />
              <UserDropDown />
            </>
          )}
        </ul>
      </Wrapper>
    </nav>
  );
}
