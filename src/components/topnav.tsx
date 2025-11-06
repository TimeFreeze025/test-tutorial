import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "~/components/ui/navigation-menu";

export default function TopNav() {
  return (
    <div className="flex w-full items-center justify-end px-4">
      <NavigationMenu>
        <NavigationMenuList className="gap-10">
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="https://www.google.com" className="text-xl">
                Home
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger>Item Two</NavigationMenuTrigger>
            <NavigationMenuContent>
              <p>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eum id
                magni incidunt praesentium perferendis porro adipisci recusandae
                voluptatibus rem voluptas!
              </p>
              <NavigationMenuLink>Link2</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}
