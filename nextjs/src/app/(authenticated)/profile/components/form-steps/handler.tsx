import { UpdateProfileType } from "@schemas/user";
import { useState } from "react";
import { ProfileAccountDetails } from "./profile-account-details";
import { ProfileCodeVerification } from "./profile-code-verification";

interface ProfileFormHandlerProps {
  user: UpdateProfileType;
}

export function ProfileFormHandler({ user }: ProfileFormHandlerProps) {
  const [step, setStep] = useState<"Form" | "Code">("Form");
  const [userSubmitted, setUserSubmitted] = useState<UpdateProfileType | null>(
    null
  );

  function handleFormSubmit(data: UpdateProfileType) {
    setUserSubmitted(data);
    setStep("Code");
  }

  return (
    <>
      {step === "Form" ? (
        <ProfileAccountDetails
          user={user}
          handleFormSubmit={handleFormSubmit}
        />
      ) : (
        <ProfileCodeVerification email={user.email} userUpdated={userSubmitted!} onCancel={() => setStep("Form")} />
      )}
    </>
  );
}
