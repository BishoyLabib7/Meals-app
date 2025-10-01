"use server";

import { redirect } from "next/navigation";
import { saveMeal } from "./meals";

export async function shareMeal(formData) {
  const mealData = {
    title: formData.get("title"),
    summary: formData.get("summary"),
    instructions: formData.get("instructions"),
    creator_email: formData.get("email"),
    creator: formData.get("name"),
    image: formData.get("image"),
  };
  await saveMeal(mealData);
  redirect("/meals");
}
