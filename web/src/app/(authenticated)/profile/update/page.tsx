import { Metadata } from "next";
import { UpdateProfileForm } from "./components/update-profile-form";

export const metadata: Metadata = {
  title: "Atualizar Perfil | GitCards",
  description: "Gerencie suas informações de perfil.",
};

export default function UpdateProfilePage() {
  return (
    <div className="container flex items-center justify-center min-h-[calc(100vh-200px)] py-10">
      <UpdateProfileForm />
    </div>
  );
}
