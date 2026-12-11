import CancelButton from "@/components/CancelButton";
import HikeForm from "@/components/HikeForm";
import { useHikesStore } from "@/store/hikes-store";
import {
  emptyHikeForm,
  type HikeFormValues,
  toHikeData,
} from "@/utils/hike-form";
import { Stack, useRouter } from "expo-router";

export default function NewHikeModal() {
  const router = useRouter();
  const addHike = useHikesStore((state) => state.addHike);

  async function save(values: HikeFormValues) {
    await addHike(toHikeData(values));
    if (router.canGoBack()) router.back();
    else router.replace("/");
  }

  return (
    <>
      <Stack.Screen options={{ headerLeft: () => <CancelButton /> }} />
      <HikeForm
        initialValues={emptyHikeForm()}
        submitLabel="Save hike"
        onSubmit={save}
      />
    </>
  );
}
