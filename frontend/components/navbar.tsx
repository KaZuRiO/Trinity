"use client";

import {
  Button,
  Kbd,
  Link,
  Input,
  Image,
  link as linkStyles,
  Avatar,
  Navbar as NextUINavbar,
  NavbarContent,
  NavbarMenu,
  NavbarMenuToggle,
  NavbarBrand,
  NavbarItem,
  NavbarMenuItem,
} from "@heroui/react";
import NextLink from "next/link";
import clsx from "clsx";
import { siteConfig } from "@/config/site";
import { ThemeSwitch } from "@/components/theme-switch";
import { SearchIcon } from "@/components/icons";
import React, { use, useEffect } from "react";
import { AuthLogout, AuthCheck } from "@/services/authentificationServices";

export const Navbar = () => {
  const searchInput = (
    <Input
      aria-label="Search"
      classNames={{
        inputWrapper: "bg-default-100",
        input: "text-sm",
      }}
      endContent={
        <Kbd className="hidden lg:inline-block" keys={["command"]}>
          K
        </Kbd>
      }
      labelPlacement="outside"
      placeholder="Search..."
      startContent={
        <SearchIcon className="text-base text-default-400 pointer-events-none flex-shrink-0" />
      }
      type="search"
    />
  );
  const [isLoggedIn, setIsLoggedIn] = React.useState(Boolean);

  const handleLogout = async () => {
    try {
      const res = await AuthLogout();
      if (res) {
        setIsLoggedIn(false);
      }
    } catch (error) {
      console.error("Error :", error);
    }
  }

  useEffect(() => {
    AuthCheck().then((res) => {
      setIsLoggedIn(res);
    });
  }, []);

  return (
    <NextUINavbar maxWidth="xl" position="sticky">
      <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
        <NavbarBrand as="li" className="gap-3 max-w-fit">
          <NextLink className="flex justify-start items-center gap-1" href="/">
            <Image
              className="pt-1"
              alt="bite"
              src="STG10-violet.png" // Utilisez un chemin relatif si le fichier est dans le dossier "public".
              width={70}
              height={70} // Spécifiez également la hauteur pour éviter les erreurs.
            />
          </NextLink>
        </NavbarBrand>
        <ul className="hidden sm:flex lg:flex gap-4 justify-start ml-2">
          {siteConfig.navItems.map((item) => (
            <NavbarItem key={item.href}>
              <NextLink
                className={clsx(
                  linkStyles({ color: "foreground" }),
                  "data-[active=true]:text-primary data-[active=true]:font-medium"
                )}
                color="foreground"
                href={item.href}
              >
                {item.label}
              </NextLink>
            </NavbarItem>
          ))}
        </ul>
      </NavbarContent>

      <NavbarContent
        className="hidden sm:flex basis-1/5 sm:basis-full"
        justify="end"
      >
        <NavbarItem className="hidden sm:flex gap-2">
          <ThemeSwitch />
        </NavbarItem>
        <NavbarItem>
          {isLoggedIn ?
            <Button as={Link} color="danger" href="/login" variant="flat" onPress={ handleLogout }>
              Logout
            </Button>
              :
            <Button as={Link} color="primary" href="/login" variant="flat" onPress={() => { setIsLoggedIn(true) }}>
              Login
            </Button>
          }
        </NavbarItem>
        {/* <NavbarItem>
          <Avatar showFallback src="https://images.unsplash.com/broken" />
        </NavbarItem> */}
      </NavbarContent>

      <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
        <ThemeSwitch />
        <NavbarMenuToggle />
      </NavbarContent>

      <NavbarMenu>
        {searchInput}
        <div className="mx-4 mt-2 flex flex-col gap-2">
          {siteConfig.navMenuItems.map((item, index) => (
            <NavbarMenuItem key={`${item}-${index}`}>
              <Link
                color={
                  index === 2
                    ? "foreground"
                    : index === siteConfig.navMenuItems.length - 1
                      ? "danger"
                      : "foreground"
                }
                href={item.href}
                size="lg"
              >
                {item.label}
              </Link>
            </NavbarMenuItem>
          ))}
        </div>
        <Button as={Link} color="primary" href="/login" variant="flat">
          Login
        </Button>
      </NavbarMenu>
    </NextUINavbar>
  );
};
