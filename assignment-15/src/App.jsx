import React, { useState } from "react";

const App = () => {
  const [text, setText] = useState("");
  const [selectedOption, setSelectedOption] = useState("");
  const [radioValue, setRadioValue] = useState("");
  const [agreement, setAgreement] = useState({
    terms: false,
    updates: false,
  });
  const [dateTime, setDateTime] = useState("");

  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleCheckboxChange = (e) => {
    setAgreement({
      ...agreement,
      [e.target.name]: e.target.checked,
    });
  };

  const validateForm = () => {
    let newErrors = {};

    if (!text.trim()) newErrors.text = "This field is required.";
    if (!selectedOption) newErrors.selectedOption = "Please select an option.";
    if (!radioValue) newErrors.radioValue = "Please select one radio option.";
    if (!agreement.terms) newErrors.terms = "You must agree to terms.";
    if (!dateTime) newErrors.dateTime = "Please select date and time.";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0; 
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setSubmittedData({
        text,
        selectedOption,
        radioValue,
        agreement,
        dateTime,
      });

      alert("✔ Form Submitted Successfully!");
    }
  };

  return (
    <div className="p-6 flex justify-center items-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white shadow p-6 rounded w-96 space-y-4">

        <h1 className="text-xl font-bold text-center text-blue-600">Simple Form</h1>

        <input
          type="text"
          placeholder="Enter text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border p-2 w-full rounded"
        />
        {errors.text && <p className="text-red-500 text-sm">{errors.text}</p>}

        <select
          className="border p-2 w-full rounded"
          value={selectedOption}
          onChange={(e) => setSelectedOption(e.target.value)}
        >
          <option value="">Select Yes or No</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
        {errors.selectedOption && <p className="text-red-500 text-sm">{errors.selectedOption}</p>}

        <div className="space-x-4">
          <label>
            <input
              type="radio"
              value="option1"
              checked={radioValue === "option1"}
              onChange={(e) => setRadioValue(e.target.value)}
            />{" "}
            Option 1
          </label>

          <label>
            <input
              type="radio"
              value="option2"
              checked={radioValue === "option2"}
              onChange={(e) => setRadioValue(e.target.value)}
            />{" "}
            Option 2
          </label>
        </div>
        {errors.radioValue && <p className="text-red-500 text-sm">{errors.radioValue}</p>}

        <div className="border rounded p-3">
          <label className="block">
            <input
              type="checkbox"
              name="terms"
              checked={agreement.terms}
              onChange={handleCheckboxChange}
            />{" "}
            I agree to Terms & Conditions
          </label>
          {errors.terms && <p className="text-red-500 text-sm">{errors.terms}</p>}

          <label className="block">
            <input
              type="checkbox"
              name="updates"
              checked={agreement.updates}
              onChange={handleCheckboxChange}
            />{" "}
            Receive Email Updates
          </label>
        </div>

        <label className="font-semibold">Select date & time:</label>
        <input
          type="datetime-local"
          className="border p-2 w-full rounded"
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
        />
        {errors.dateTime && <p className="text-red-500 text-sm">{errors.dateTime}</p>}

        <button className="bg-blue-600 text-white p-2 rounded w-full hover:bg-blue-700">
          Submit
        </button>
      </form>

      {submittedData && (
        <div className="ml-6 bg-white p-4 shadow rounded w-80">
          <h2 className="font-bold text-lg mb-2 text-green-600">Submitted Data</h2>
          <pre className="text-sm text-gray-700 whitespace-pre-wrap">
{JSON.stringify(submittedData, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default App;
