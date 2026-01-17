import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="border-t">
      <div className="flex-center wrapper flex-between flex flex-col gap-4 p-5 text-center sm:flex-row">
        <Link href={"/"}>
          <Image
            src={"/assets/images/logo.svg"}
            alt="logo"
            width={128}
            height={38}
          />
        </Link>
        <div>
          <p className="text-gray-500 dark:text-neutral-500">
            We&apos;re part of the{" "}
            <a
              className="text-blue-600 decoration-2 hover:underline focus:outline-none focus:underline font-medium dark:text-blue-500"
              href="#"
            >
              Artisan Blue Ocean
            </a>{" "}
            family.
          </p>
          <p className="text-gray-500 dark:text-neutral-500">
            © Festify. 2024 Artisan Blue Ocean. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
