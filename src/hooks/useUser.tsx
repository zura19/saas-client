import { useAppSelector } from "@/store/store";

export default function useUser() {
  const { user: data } = useAppSelector((state) => state);

  return { user: data };
}
