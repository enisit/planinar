import CancelButton from "@/components/CancelButton";
import HikeForm from "@/components/HikeForm";
import { saveHike } from "@/data/api";
import {
  emptyHikeForm,
  type HikeFormValues,
  toHikeData,
} from "@/utils/hike-form";
import { Stack, useRouter } from "expo-router";

export default function NewHikeModal() {
  const router = useRouter();

  async function save(values: HikeFormValues) {
    await saveHike(toHikeData(values));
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
