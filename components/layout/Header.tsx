import Image from "next/image";
import React from "react";
import Button from "../common/Button";

const Header = () => {
  return (
    <>
      <div className="bg-primary flex items-center justify-between h-[47px] w-full">
        <div className="flex flex-1 items-center justify-center">
          <Image src="/assets/case.png" alt="case" width={20} height={16} />
          <span className="text-white text-[14px] font-semibold mx-2">
            Overseas trip? Get the latest information on travel guides
          </span>
          <Button
            type="secondary"
            onClick={() => console.log("Button clicked")}
            label="More Info"
            className=""
            disabled={false}
          />
        </div>
      </div>
      <div className="flex container items-center justify-between my-[22px] w-full">
        <div className="flex flex-1 items-center justify-center">
          <Image
            src="/assets/site-logo.png"
            alt="site logo"
            width={58.733699798583984}
            height={30.601991653442383}
          />
          <span className="text-white text-[14px] font-semibold mx-2">
            Overseas trip? Get the latest information on travel guides
          </span>
          <div className="flex gap-2">
            <Button
              type="primary"
              onClick={() => console.log("Button clicked")}
              label="Sign in"
              className=""
              disabled={false}
            />
            <Button
              type="tertiary"
              onClick={() => console.log("Button clicked")}
              label="Sign up"
              className=""
              disabled={false}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
