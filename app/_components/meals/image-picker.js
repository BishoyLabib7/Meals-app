"use client";

import { useRef, useState } from "react";
import Image from "next/image";

import classes from "./image-picker.module.css";

export default function ImagePicker({ label, name }) {
  const [pickedImage, setPickedImage] = useState();
  const ImagePicker = useRef();

  const handlePickClick = () => {
    ImagePicker.current.click();
  };

  const handlePickedImage = (event) => {
    const imageFile = event.target.files[0];

    if (!imageFile) {
      setPickedImage(null);
      return;
    }
    const fileRender = new FileReader();

    fileRender.onload = () => {
      setPickedImage(fileRender.result);
    };

    fileRender.readAsDataURL(imageFile);
  };

  return (
    <div className={classes.picker}>
      <label htmlFor={name}>{label}</label>
      <div className={classes.controls}>
        <div className={classes.preview}>
          {!pickedImage && <p>No image picked yet.</p>}
          {pickedImage && (
            <Image
              src={pickedImage}
              alt="The image selected by the user."
              fill
            />
          )}
        </div>
        <input
          className={classes.input}
          type="file"
          id={name}
          accept="image/png, image/jpeg"
          name={name}
          ref={ImagePicker}
          onChange={handlePickedImage}
        />
        <button
          className={classes.button}
          type="button"
          onClick={handlePickClick}
        >
          Pick an Image
        </button>
      </div>
    </div>
  );
}
