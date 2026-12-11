import CancelButton from "@/components/CancelButton";
import EmptyState from "@/components/EmptyState";
import HikeForm from "@/components/HikeForm";
import { useHike } from "@/hooks/useHike";
import { useHikesStore } from "@/store/hikes-store";
import {
  type HikeFormValues,
  toFormValues,
  toHikeData,
} from "@/utils/hike-form";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { ActivityIndicator } from "react-native";

export default function EditHikeModal() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const hike = useHike(id);
  const updateHike = useHikesStore((state) => state.updateHike);
  const status = useHikesStore((state) => state.status);
  async function save(values: HikeFormValues) {
    await updateHike(id, toHikeData(values));
    if (router.canGoBack()) router.back();
    else router.replace(`/hike/${id}`);
  }

  if (status === "loading" || status === "idle") {
    return <ActivityIndicator />;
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
