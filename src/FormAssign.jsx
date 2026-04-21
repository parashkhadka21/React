import { useState } from "react";

function FormAssign() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
    gender: "",
    subjects: [],
    file: null,
    url: "",
    choice: "",
    about: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      let updatedSubjects = [...formData.subjects];
      if (checked) {
        updatedSubjects.push(value);
      } else {
        updatedSubjects = updatedSubjects.filter((sub) => sub !== value);
      }
      setFormData({ ...formData, subjects: updatedSubjects });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleFile = (e) => {
    setFormData({ ...formData, file: e.target.files[0] });
  };

  const validate = () => {
    let err = {};

    if (formData.firstName.length < 3)
      err.firstName = "First name must be at least 3 characters";

    if (formData.lastName.length < 3)
      err.lastName = "last name must be at least 3 characters";

    if (!formData.email.includes("@")) err.email = "Enter valid email";

    if (formData.contact.length < 10)
      err.contact = "Enter valid contact number";

    if (!formData.gender) err.gender = "Select gender";

    if (formData.subjects.length === 0)
      err.subjects = "Select at least one subject";

    if (!formData.file) err.file = "Upload resume";

    if (!formData.choice) err.choice = "Select an option";

    return err;
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    // clear previous errors
    setErrors({});

    if (formData.firstName.length < 3) {
      setErrors({ firstName: "First name must be at least 3 characters" });
      return;
    }
    if (formData.lastName.length < 3) {
      setErrors({ lastName: "Last name must be at least 3 characters" });
      return;
    }

    if (!formData.email.includes("@")) {
      setErrors({ email: "Enter valid email" });
      return;
    }

    if (formData.contact.length < 10) {
      setErrors({ contact: "Enter valid contact number" });
      return;
    }

    if (!formData.gender) {
      setErrors({ gender: "Select gender" });
      return;
    }

    if (formData.subjects.length === 0) {
      setErrors({ subjects: "Select at least one subject" });
      return;
    }

    if (!formData.file) {
      setErrors({ file: "Upload resume" });
      return;
    }

    if (!formData.choice) {
      setErrors({ choice: "Select an option" });
      return;
    }

    // if everything is valid
    console.log(formData);

    // reset form
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      contact: "",
      gender: "",
      subjects: [],
      file: null,
      url: "",
      choice: "",
      about: "",
    });

    setErrors({});
  };

  return (
    <div className="container">
      <h2>Form in React</h2>

      <form onSubmit={handleSubmit}>
        First Name *
        <br />
        <input
          type="text"
          name="firstName"
          placeholder="Enter First Name"
          value={formData.firstName}
          onChange={handleChange}
        />
        {errors.firstName && <p>{errors.firstName}</p>}
        <br />
        Last Name
        <br />
        <input
          type="text"
          name="lastName"
          placeholder="Enter Last Name"
          value={formData.lastName}
          onChange={handleChange}
        />
        {errors.lastName && <p>{errors.lastName}</p>}
        <br />
        Email
        <br />
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p>{errors.email}</p>}
        <br />
        Contact
        <br />
        <input
          type="text"
          name="contact"
          placeholder="Enter Mobile number"
          value={formData.contact}
          onChange={handleChange}
        />
        {errors.contact && <p>{errors.contact}</p>}
        <br />
        {/* Gender */}
        <div>
          <label>Gender: </label>
          <input
            type="radio"
            name="gender"
            value="Male"
            onChange={handleChange}
          />{" "}
          Male
          <input
            type="radio"
            name="gender"
            value="Female"
            onChange={handleChange}
          />{" "}
          Female
          <input
            type="radio"
            name="gender"
            value="Other"
            onChange={handleChange}
          />{" "}
          Other
        </div>
        {errors.gender && <p>{errors.gender}</p>}
        {/* Subjects */}
        <div>
          <label>Your best Subject:</label>
          <input type="checkbox" value="English" onChange={handleChange} />{" "}
          English
          <input type="checkbox" value="Maths" onChange={handleChange} /> Maths
          <input type="checkbox" value="Physics" onChange={handleChange} />{" "}
          Physics
        </div>
        {errors.subjects && <p>{errors.subjects}</p>}
        <br />
        {/* File */}
        Upload Resume
        <br />
        <input type="file" onChange={handleFile} />
        {errors.file && <p>{errors.file}</p>}
        <br />
        {/* URL */}
        Enter URL
        <br />
        <input
          type="url"
          name="url"
          placeholder="Enter url"
          value={formData.url}
          onChange={handleChange}
        />
        <br />
        {/* Select */}
        Select your choice
        <br />
        <select name="choice" value={formData.choice} onChange={handleChange}>
          <option value="">Select your Ans</option>
          <option value="Option1">Option 1</option>
          <option value="Option2">Option 2</option>
        </select>
        {errors.choice && <p>{errors.choice}</p>}
        <br />
        {/* About */}
        About
        <br />
        <textarea
          name="about"
          placeholder="About yourself"
          value={formData.about}
          onChange={handleChange}
        />
        {/* Buttons */}
        <div>
          <button
            type="button"
            onClick={() =>
              setFormData({
                firstName: "",
                lastName: "",
                email: "",
                contact: "",
                gender: "",
                subjects: [],
                file: null,
                url: "",
                choice: "",
                about: "",
              })
            }
          >
            Reset
          </button>

          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
}

export default FormAssign;
