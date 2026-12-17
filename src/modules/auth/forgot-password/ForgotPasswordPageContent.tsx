'use client'

import { useState } from "react";
import SendCodeSection from "./send-code/SendCodeSection";
import ValidateCodeSection from "./validate-code/ValidateCodeSection";
import UpdatePasswordSection from "./update-password/UpdatePasswordSection";
import Image from "next/image";

export default function ForgotPasswordPageContent() {
  const [section, setSection] = useState('send-code')
  function selectSection(currentSection: string) {
    if (currentSection == 'send-code') {
      return <SendCodeSection setSection={setSection} />
    } else if (currentSection == 'validate-code') {
      return <ValidateCodeSection setSection={setSection} />
    } else if (currentSection == 'update-password') {
      return <UpdatePasswordSection setSection={setSection} />
    }
  }
  return (
    <div className="px-6 py-6 lg:flex lg:items-stretch h-full ">
      <div className="w-full flex flex-col items-center justify-center lg:w-1/2">
        <div className="flex items-center gap-2">
          <Image alt="Iris logo" src={'/assets/iris-dark.png'} width={128} height={128} className="h-auto w-24" />
        </div>
        <div className="lg:w-3/5 w-full">
          {selectSection(section)}
        </div>
      </div>
      <div className="w-1/2 hidden lg:flex justify-center flex-1  ">
        <Image alt="Home admin preview" src={'/assets/auth-details.jpeg'} className="h-auto w-auto rounded-4xl" width={680} height={680} />
      </div>
    </div>
  );
}
