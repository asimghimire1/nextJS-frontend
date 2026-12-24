"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function action() {
  revalidatePath("/example/image");
  redirect("/example/image");
}