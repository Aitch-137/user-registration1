import { useState } from "react";
import "./UserRegistration.css";

const hobbies = [
  {
    value: "music",
    name: "Music",
  },
  {
    value: "movie",
    name: "Movies",
  },
  {
    value: "plastic-model",
    name: "Plastic Model",
  },
];

const genders = [
  {
    value: "male",
    name: "Male",
  },
  {
    value: "female",
    name: "Female",
  },
  {
    value: "others",
    name: "Others",
  },
];

const departments = {
  accounting: {
    name: "Accounting",
    positions: [
      {
        value: "accountant",
        name: "Accountant",
      },
      {
        value: "senior-accountant",
        name: "Senior Accountant",
      },
      {
        value: "payroll-officer",
        name: "Payroll Officer",
      },
    ],
  },

  informationTechnology: {
    name: "Information Technology",
    positions: [
      {
        value: "developer",
        name: "Developer",
      },
      {
        value: "system-analyst",
        name: "System Analyst",
      },
      {
        value: "network-administrator",
        name: "Network Administrator",
      },
    ],
  },

  humanResources: {
    name: "Human Resources",
    positions: [
      {
        value: "hr-officer",
        name: "HR Officer",
      },
      {
        value: "recruiter",
        name: "Recruiter",
      },
      {
        value: "hr-manager",
        name: "HR Manager",
      },
    ],
  },
};

const initialFormData = {
  username: "",
  firstname: "",
  lastname: "",
  gender: "",
  hobbies: [],
  department: "",
  jobPosition: "",
};

function UserRegistration() {
  const [formData, setFormData] = useState(initialFormData);
  const [submittedData, setSubmittedData] = useState(null);

  const selectedDepartment = departments[formData.department];

  function handleInputChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  function handleDepartmentChange(event) {
    const department = event.target.value;

    const firstPosition =
      departments[department]?.positions[0]?.value || "";

    setFormData((previousData) => ({
      ...previousData,
      department,
      jobPosition: firstPosition,
    }));
  }

  function handleHobbyChange(event) {
    const { value, checked } = event.target;

    setFormData((previousData) => {
      let updatedHobbies;

      if (checked) {
        updatedHobbies = [...previousData.hobbies, value];
      } else {
        updatedHobbies = previousData.hobbies.filter(
          (hobby) => hobby !== value
        );
      }

      return {
        ...previousData,
        hobbies: updatedHobbies,
      };
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    setSubmittedData({
      ...formData,
    });
  }

  function handleReset() {
    setFormData(initialFormData);
    setSubmittedData(null);
  }

  function getGenderName(genderValue) {
    return (
      genders.find((gender) => gender.value === genderValue)?.name ||
      "Not selected"
    );
  }

  function getHobbyNames(selectedHobbies) {
    if (selectedHobbies.length === 0) {
      return "No hobbies selected";
    }

    return selectedHobbies
      .map(
        (selectedHobby) =>
          hobbies.find((hobby) => hobby.value === selectedHobby)?.name
      )
      .filter(Boolean)
      .join(", ");
  }

  function getDepartmentName(departmentValue) {
    return departments[departmentValue]?.name || "Not selected";
  }

  function getPositionName(departmentValue, positionValue) {
    const department = departments[departmentValue];

    return (
      department?.positions.find(
        (position) => position.value === positionValue
      )?.name || "Not selected"
    );
  }

  return (
    <main className="registration-page">
      <section className="registration-container">
        <h1>User Registration</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-section">
            <div className="form-row">
              <label htmlFor="username">Username</label>

              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="firstname">Firstname</label>

              <input
                type="text"
                id="firstname"
                name="firstname"
                value={formData.firstname}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="lastname">Lastname</label>

              <input
                type="text"
                id="lastname"
                name="lastname"
                value={formData.lastname}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-row">
              <span className="field-label">Gender</span>

              <div className="choice-group">
                {genders.map((gender) => (
                  <label className="choice-item" key={gender.value}>
                    <input
                      type="radio"
                      name="gender"
                      value={gender.value}
                      checked={formData.gender === gender.value}
                      onChange={handleInputChange}
                    />

                    {gender.name}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-row">
              <span className="field-label">Hobbies</span>

              <div className="choice-group">
                {hobbies.map((hobby) => (
                  <label className="choice-item" key={hobby.value}>
                    <input
                      type="checkbox"
                      name="hobbies"
                      value={hobby.value}
                      checked={formData.hobbies.includes(hobby.value)}
                      onChange={handleHobbyChange}
                    />

                    {hobby.name}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-row">
              <label htmlFor="department">Department</label>

              <select
                id="department"
                name="department"
                value={formData.department}
                onChange={handleDepartmentChange}
              >
                <option value="">Select a department</option>

                {Object.entries(departments).map(
                  ([departmentValue, department]) => (
                    <option
                      key={departmentValue}
                      value={departmentValue}
                    >
                      {department.name}
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="form-row">
              <label htmlFor="jobPosition">Job Position</label>

              <select
                id="jobPosition"
                name="jobPosition"
                value={formData.jobPosition}
                onChange={handleInputChange}
                disabled={!formData.department}
              >
                {!formData.department && (
                  <option value="">
                    Select a department first
                  </option>
                )}

                {selectedDepartment?.positions.map((position) => (
                  <option
                    key={position.value}
                    value={position.value}
                  >
                    {position.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="button-section">
            <button
              type="button"
              className="reset-button"
              onClick={handleReset}
            >
              Reset
            </button>

            <button type="submit" className="submit-button">
              Submit
            </button>
          </div>
        </form>

        {submittedData && (
          <section className="submitted-section">
            <h2>Submitted Information</h2>

            <div className="submitted-data">
              <p>
                <strong>Username:</strong>
                <span>{submittedData.username}</span>
              </p>

              <p>
                <strong>Firstname:</strong>
                <span>{submittedData.firstname}</span>
              </p>

              <p>
                <strong>Lastname:</strong>
                <span>{submittedData.lastname}</span>
              </p>

              <p>
                <strong>Gender:</strong>
                <span>
                  {getGenderName(submittedData.gender)}
                </span>
              </p>

              <p>
                <strong>Hobbies:</strong>
                <span>
                  {getHobbyNames(submittedData.hobbies)}
                </span>
              </p>

              <p>
                <strong>Department:</strong>
                <span>
                  {getDepartmentName(
                    submittedData.department
                  )}
                </span>
              </p>

              <p>
                <strong>Job Position:</strong>
                <span>
                  {getPositionName(
                    submittedData.department,
                    submittedData.jobPosition
                  )}
                </span>
              </p>
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

export default UserRegistration;