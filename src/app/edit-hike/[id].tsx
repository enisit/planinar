import CancelButton from "@/components/CancelButton";
import EmptyState from "@/components/EmptyState";
import HikeForm from "@/components/HikeForm";
import { getHike, updateHike } from "@/data/api";
import {
  type HikeFormValues,
  toFormValues,
  toHikeData,
} from "@/utils/hike-form";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";

export default function EditHikeModal() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const hike = getHike(id);

  async function save(values: HikeFormValues) {
    await updateHike(id, toHikeData(values));
    if (router.canGoBack()) router.back();
    else router.replace(`/hike/${id}`);
  }

  if (!hike) {
    return (
      <>
        <Stack.Screen
          options={{ title: "Not found", headerLeft: () => <CancelButton /> }}
        />
        <EmptyState
          title="Hike not found"
          message={`There is no hike with id "${id}".`}
        />
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ headerLeft: () => <CancelButton /> }} />
      <HikeForm
        initialValues={toFormValues(hike)}
        submitLabel="Save changes"
        onSubmit={save}
      />
    </>
  );
}
