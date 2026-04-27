import { redirect } from "next/navigation";

type TmaPageProps = {
  searchParams: {
    startapp?: string;
  };
};

export default function TmaPage({ searchParams }: TmaPageProps) {
  const startapp = searchParams.startapp?.trim();

  if (startapp?.startsWith("profile_")) {
    const userId = startapp.replace("profile_", "").trim();
    if (userId) {
      redirect(`/u/${encodeURIComponent(userId)}`);
    }
  }

  if (startapp) {
    redirect(`/transactions/confirm?token=${encodeURIComponent(startapp)}`);
  }

  redirect("/dashboard");
}
