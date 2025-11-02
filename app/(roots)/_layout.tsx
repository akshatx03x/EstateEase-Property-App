import { Slot, useRouter } from "expo-router";
import { useEffect } from "react";
import { useGlobalContext } from "@/lib/global-provider";

export default function AuthLayout() {
  const { loading, isLogged } = useGlobalContext();
  const router = useRouter();

  useEffect(() => {
    if (!loading && isLogged) {
      router.replace("/");
    }
  }, [loading, isLogged]);

  return <Slot />;
}
