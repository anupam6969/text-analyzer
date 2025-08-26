import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("");

  const upperCase = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Text converted into uppercase", "Success");
  };

  const lowerCase = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Text converted into lowercase", "Success");
  };

  const handleOnChange = (event) => {
    // console.log("cliked on");
    setText(event.target.value);
  };

  const handleOnClear = () => {
    let newText = "";
    setText(newText);
    props.showAlert("Cleared clipBoard", "Success");
  };

  const handleOnCopy = () => {
    let text = document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
    props.showAlert("Copied to clipboard", "Success");
  };

  const removeExtraSpaces = () => {
       let newText = text.trim().replace(/\n+/g, '\n').replace(/\s+/g, ' ');
       setText(newText);
       props.showAlert("Extra spaces removed", "Success");
  };

  return (
    <>
      <div className="container">
        <h1 style={{ color: props.mode === "light" ? "black" : "white" }}>
          {props.heading}
        </h1>
        <div className="mb-4">
          <textarea
            className="form-control"
            value={text}
            style={{
              backgroundColor: props.mode === "light" ? "white" : "#29292b",
              color: props.mode === "light" ? "black" : "white",
            }}
            onChange={handleOnChange}
            id="myBox"
            rows="8"
          ></textarea>
        </div>
        <button className="btn btn-primary mx-1" onClick={upperCase}>
          convert to uppercase
        </button>
        <button className="btn btn-primary mx-1" onClick={lowerCase}>
          convert to lowercase
        </button>

        <button
          type="button"
          className="btn btn-info mx-1"
          onClick={handleOnCopy}
        >
          Copy Text
        </button>
        <button
          type="button"
          className="btn btn-danger mx-1"
          onClick={handleOnClear}
        >
          Clear Text
        </button>
        <button
          type="button"
          className="btn btn-danger mx-1"
          onClick={removeExtraSpaces}
        >
          Remove Extra spaces
        </button>
      </div>

      <div
        className="container"
        style={{ color: props.mode === "light" ? "black" : "white" }}
      >
        <h1> Text Summary </h1>
        <p>
          {text.length} characters , {text.split(" ").length-1} words
        </p>
        <hr />
        <h2>Preview</h2>
        <p>
          {text.length > 0
            ? text
            : "Enter the text into textbox to preview here"}
        </p>
      </div>
    </>
  );
}
