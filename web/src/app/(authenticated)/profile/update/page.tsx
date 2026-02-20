import { Metadata } from "next";
import { UpdateProfileForm } from "./components/update-profile-form";
import { SendUpdateCodeAction } from "./_actions/send-update-code";

export const metadata: Metadata = {
  title: "Atualizar Perfil | Git Assets",
  description: "Gerencie suas informações de perfil.",
};

export default async function UpdateProfilePage() {
  await SendUpdateCodeAction();

  return (
    <div className="container flex items-center justify-center min-h-[calc(100vh-200px)] py-10">
      <UpdateProfileForm />
    </div>
  );
}
