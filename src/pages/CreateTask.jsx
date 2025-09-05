import React, { Fragment } from "react";
import { Form } from "react-router";
import FormInput from "../components/FormInput";
import FormTextarea from "../components/FormTextarea";
import Select from "react-select";
import { useCollection } from "../hooks/useCollection";

function CreateTask() {
  const { data } = useCollection("users");
  return (
    <Form method="post">
      <FormInput
        label="Title:"
        name="title"
        type="text"
        placeholder="Task title"
      />
      <FormTextarea
        label="Description:"
        name="description"
        type="text"
        placeholder="Task description"
      />
      <FormInput label="End Task Date:" name="deta" type="date" />

      <Select
        isMulti
        name="users"
        options={
          data &&
          data.map((user) => ({
            value: user.uid,
            label: (
              <>
                <img
                  src={user.photoURL}
                  alt={user.displayName}
                  width={30}
                  height={30}
                  className="rounded-full inline-block mr-2"
                />
                {user.displayName}
              </>
            ),
          }))
        }
        classNamePrefix="select"
        styles={{
          control: (base, state) => ({
            ...base,
            backgroundColor: "#000000",
            borderColor: state.isFocused ? "#000000" : "lime",
            boxShadow: state.isFocused ? "0 0 0 2px #00ff00" : "none",
            cursor: "pointer",
            "&:hover": {},
          }),
          input: (base) => ({
            ...base,
            color: "#00ff00",
          }),
          placeholder: (base) => ({
            ...base,
            color: "#00ff00",
            opacity: 0.7,
          }),
          singleValue: (base) => ({
            ...base,
            color: "#00ff00",
          }),
          menu: (base) => ({
            ...base,
            backgroundColor: "#000000",
            borderRadius: "8px",
            marginTop: "10px",
            boxShadow: "0 4px 8px rgba(0, 255, 0, 0.3)",
          }),
          menuList: (base) => ({
            ...base,
            backgroundColor: "#000000",
            padding: 0,
            borderRadius: "8px",
            maxHeight: 250,
            overflowY: "auto",
          }),
          option: (base, state) => ({
            ...base,

            cursor: "pointer",
            padding: "10px 15px",
            transition: "background-color 0.3s ease",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            ":active": {
              backgroundColor: "#ff0000", // active (click) qizil rang
              color: "#000000",
            },
            backgroundColor: state.isSelected
              ? "#00ff00" // tanlangan option fon rangi
              : state.isFocused
              ? "#00ff00" // hover fon rangi
              : "#000000", // default fon
            color: state.isSelected
              ? "#000000" // tanlangan option text rangi
              : state.isFocused
              ? "#000000" // hover text rangi
              : "#00ff00", // default text rangi
          }),
          noOptionsMessage: (base) => ({
            ...base,
            color: "#00ff00",
            backgroundColor: "#000000",
            textAlign: "center",
            padding: "10px",
            fontStyle: "italic",
          }),
          multiValue: (base) => ({
            ...base,
            backgroundColor: "#00ff00",
            borderRadius: "12px",
            padding: "2px 6px",
            color: "#000000",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }),
          multiValueLabel: (base) => ({
            ...base,
            color: "#000000",
            fontWeight: "600",
            fontSize: "0.9em",
          }),
          multiValueRemove: (base) => ({
            ...base,
            color: "#000000",
            backgroundColor: "#ff0000",
            borderRadius: "12px",
            padding: "6px",
            cursor: "pointer",
            ":hover": {
              backgroundColor: "#cc0000",
              color: "#ffffff",
            },
          }),
        }}
      />
    </Form>
  );
}

export default CreateTask;
