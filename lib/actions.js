"use server";

import { redirect } from "next/navigation";
import { saveMeal } from "./meals";

function inValidData(value) {
  return !value || value.trim() === "";
}

export async function shareMeal(prevState, formData) {
  const mealData = {
    title: formData.get("title"),
    summary: formData.get("summary"),
    instructions: formData.get("instructions"),
    creator_email: formData.get("email"),
    creator: formData.get("name"),
    image: formData.get("image"),
  };

  if (
    inValidData(mealData.title) ||
    inValidData(mealData.summary) ||
    inValidData(mealData.instructions) ||
    inValidData(mealData.creator) ||
    !mealData.creator_email.includes("@") ||
    !mealData.image ||
    mealData.image.size === 0
  ) {
    return {
      message: "Invalid input - please check your data.",
    };
  }

  await saveMeal(mealData);
  redirect("/meals");
}
